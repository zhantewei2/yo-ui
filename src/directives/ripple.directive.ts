import type { Directive, DirectiveBinding } from "vue";
import { handleRipple } from "../ripple/ripple";
import type {RippleOpts} from "../ripple/ripple";


export const RippleDirective: Directive = {
    mounted(el: HTMLElement, binding: DirectiveBinding<RippleOpts>) {
        const opts = binding.value || {};
        handleRipple(el, opts)
        opts.autoSize = opts.autoSize ?? true;
    },
};