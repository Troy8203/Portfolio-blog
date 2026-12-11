class ProjectPreviewElement extends HTMLElement {
    private listeners?: AbortController;

    connectedCallback() {
        this.listeners = new AbortController();
        const { signal } = this.listeners;
        const panel = this.querySelector<HTMLElement>("[popover]")!;
        const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
        const stiffness = Math.max(1, Number(this.dataset.stiffness));
        const damping = Math.max(0.1, Number(this.dataset.damping));
        const tilt = this.dataset.tilt === "true";
        const margin = 12;
        let x = 0, y = 0, targetX = 0, targetY = 0;
        let velocityX = 0, velocityY = 0;
        let frame = 0, lastTime = 0;

        function paint() {
            const angle = tilt ? Math.max(-5, Math.min(5, velocityX / 90)) : 0;
            panel.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${angle}deg)`;
        }

        function snap() {
            cancelAnimationFrame(frame);
            frame = velocityX = velocityY = 0;
            x = targetX;
            y = targetY;
            paint();
        }

        function animate(now: number) {
            const dt = Math.min((now - lastTime) / 1000, 1 / 30);
            lastTime = now;
            velocityX += ((targetX - x) * stiffness - velocityX * damping) * dt;
            velocityY += ((targetY - y) * stiffness - velocityY * damping) * dt;
            x += velocityX * dt;
            y += velocityY * dt;
            if (Math.hypot(targetX - x, targetY - y) < 0.4 && Math.hypot(velocityX, velocityY) < 2) {
                snap();
                return;
            }
            paint();
            frame = requestAnimationFrame(animate);
        }

        function position(left: number, below: number, above: number, follow = false) {
            const maxX = document.documentElement.clientWidth - panel.offsetWidth - margin;
            const maxY = window.innerHeight - panel.offsetHeight - margin;
            targetX = Math.max(margin, Math.min(left, maxX));
            targetY = Math.max(margin, Math.min(below <= maxY ? below : above - panel.offsetHeight, maxY));
            if (!follow || reducedMotion.matches || !panel.hasAttribute("data-positioned")) {
                panel.dataset.positioned = "";
                snap();
            } else if (!frame) {
                lastTime = performance.now();
                frame = requestAnimationFrame(animate);
            }
        }

        const anchor = () => {
            const rect = this.getBoundingClientRect();
            position(rect.left, rect.bottom + margin, rect.top - margin);
        };
        const isOpen = () => panel.matches(":popover-open");
        const close = () => { if (isOpen()) panel.hidePopover(); };
        const track = (event: PointerEvent) => {
            if (event.pointerType === "touch" || !isOpen()) return;
            if (reducedMotion.matches) anchor();
            else position(event.clientX + margin, event.clientY + margin, event.clientY - margin, true);
        };

        this.addEventListener("pointerenter", (event) => {
            if (event.pointerType === "touch") return;
            panel.showPopover();
            track(event);
        }, { signal });
        this.addEventListener("pointermove", track, { signal });
        this.addEventListener("pointerleave", (event) => {
            if (event.pointerType !== "touch" && !this.querySelector(":focus-visible")) close();
        }, { signal });
        this.addEventListener("focusin", (event) => {
            if (event.target instanceof HTMLElement && event.target.matches(":focus-visible")) {
                panel.showPopover();
                anchor();
            }
        }, { signal });
        this.addEventListener("focusout", (event) => {
            if (!this.contains(event.relatedTarget as Node | null)) close();
        }, { signal });

        // Native popover buttons handle touch, Escape and outside clicks.
        panel.addEventListener("toggle", () => {
            if (isOpen() && !panel.hasAttribute("data-positioned")) anchor();
        }, { signal });
        panel.addEventListener("beforetoggle", (event) => {
            if (event.newState === "closed") {
                cancelAnimationFrame(frame);
                frame = 0;
                delete panel.dataset.positioned;
                panel.style.removeProperty("transform");
            }
        }, { signal });
        window.addEventListener("scroll", close, { signal, passive: true });
        window.addEventListener("resize", close, { signal });
        signal.addEventListener("abort", () => cancelAnimationFrame(frame));
    }

    disconnectedCallback() {
        this.listeners?.abort();
    }
}

customElements.define("project-preview", ProjectPreviewElement);
