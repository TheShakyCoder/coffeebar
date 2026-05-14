import { ssrInterpolate, ssrRenderAttrs, ssrRenderList } from "vue/server-renderer";
import { mergeProps, useSSRContext } from "vue";
//#region resources/js/Pages/Home/Partials/Stats.vue
var _sfc_main = {
	__name: "Stats",
	__ssrInlineRender: true,
	setup(__props) {
		const highlights = [
			{
				icon: "☕",
				label: "Quality Coffee"
			},
			{
				icon: "🍵",
				label: "Specialty Teas"
			},
			{
				icon: "🎂",
				label: "Homemade Cakes"
			},
			{
				icon: "🥂",
				label: "Afternoon Tea"
			},
			{
				icon: "🏅",
				label: "Regular Giveaways"
			}
		];
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "bg-paper py-12" }, _attrs))}><div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8"><p class="text-center font-hand text-coffee-caramel text-2xl mb-6"> a few of our favourite things </p><div class="flex flex-wrap items-center justify-center gap-3 sm:gap-4"><!--[-->`);
			ssrRenderList(highlights, (h) => {
				_push(`<div class="flex items-center gap-2.5 bg-coffee-ivory rounded-full pl-3 pr-5 py-2.5 shadow-warm-sm border border-coffee-caramel/10"><span class="grid place-items-center h-9 w-9 rounded-full bg-coffee-caramel/12 text-lg leading-none" aria-hidden="true">${ssrInterpolate(h.icon)}</span><span class="text-sm font-bold text-coffee-mid">${ssrInterpolate(h.label)}</span></div>`);
			});
			_push(`<!--]--></div></div></div>`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Home/Partials/Stats.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
//#endregion
export { _sfc_main as default };
