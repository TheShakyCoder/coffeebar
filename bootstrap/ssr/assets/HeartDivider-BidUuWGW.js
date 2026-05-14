import { ssrRenderAttrs, ssrRenderClass } from "vue/server-renderer";
import { mergeProps, useSSRContext } from "vue";
//#region resources/js/Components/HeartDivider.vue
var _sfc_main = {
	__name: "HeartDivider",
	__ssrInlineRender: true,
	props: {
		align: {
			type: String,
			default: "left"
		},
		tone: {
			type: String,
			default: "caramel"
		}
	},
	setup(__props) {
		/**
		* Soft heart-flanked divider — the homely replacement for hard rule lines.
		* Pulls the brand's heart motif (logo + garden sign) through every section.
		*/
		const lineTone = {
			caramel: "bg-coffee-caramel/35",
			gold: "bg-coffee-gold/45",
			cream: "bg-coffee-cream/35"
		};
		const heartTone = {
			caramel: "text-coffee-caramel",
			gold: "text-coffee-gold",
			cream: "text-coffee-cream"
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({
				class: ["flex items-center gap-3", __props.align === "center" ? "justify-center" : "justify-start"],
				"aria-hidden": "true"
			}, _attrs))}><span class="${ssrRenderClass([lineTone[__props.tone], "h-px w-10 rounded-full"])}"></span><svg class="${ssrRenderClass([heartTone[__props.tone], "h-4 w-4 shrink-0"])}" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path></svg><span class="${ssrRenderClass([[lineTone[__props.tone], __props.align === "center" ? "w-10" : "w-20"], "h-px rounded-full"])}"></span></div>`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/HeartDivider.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
//#endregion
export { _sfc_main as t };
