import { t as _sfc_main$1 } from "./HeartDivider-BidUuWGW.js";
import { Link } from "@inertiajs/vue3";
import { ssrInterpolate, ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderStyle } from "vue/server-renderer";
import { createBlock, createTextVNode, createVNode, mergeProps, openBlock, unref, useSSRContext, withCtx } from "vue";
//#region resources/js/Pages/Home/Partials/News.vue
var _sfc_main = {
	__name: "News",
	__ssrInlineRender: true,
	setup(__props) {
		const news = [
			{
				date: "1 May 2026",
				title: "New seasonal coffee blend just landed",
				excerpt: "We've added a brighter, fruit-forward single origin to the bar this month — pour overs and flat whites available all week.",
				tag: "On the Bar"
			},
			{
				date: "15 Apr 2026",
				title: "Pick 'n' mix trailer now available for hire",
				excerpt: "Bring a sweet-shop centrepiece to your wedding, party, or corporate event. Our mobile trailer is booking through summer.",
				tag: "Hire"
			},
			{
				date: "1 Apr 2026",
				title: "Afternoon tea hampers, now to take away",
				excerpt: "Finger sandwiches, scones with clotted cream, and a tier of homemade cakes — boxed beautifully and ready to collect.",
				tag: "Gifts"
			}
		];
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({
				id: "news",
				class: "py-24 bg-coffee-cream"
			}, _attrs))}><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14"><div><p class="font-hand text-coffee-caramel text-3xl mb-1">from the bar</p><h2 class="font-display text-coffee-espresso font-extrabold leading-tight" style="${ssrRenderStyle({ "font-size": "clamp(1.9rem, 3.5vw, 2.8rem)" })}"> Latest <em class="not-italic text-coffee-caramel">news</em>. </h2>`);
			_push(ssrRenderComponent(_sfc_main$1, { class: "mt-5" }, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(unref(Link), {
				href: "/news-updates",
				class: "inline-flex items-center gap-2 self-start px-6 py-3 rounded-full bg-coffee-caramel/12 text-sm font-bold text-coffee-caramel hover:bg-coffee-caramel hover:text-coffee-ivory transition-colors"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` All news <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7"${_scopeId}></path></svg>`);
					else return [createTextVNode(" All news "), (openBlock(), createBlock("svg", {
						class: "w-4 h-4",
						fill: "none",
						viewBox: "0 0 24 24",
						stroke: "currentColor"
					}, [createVNode("path", {
						"stroke-linecap": "round",
						"stroke-linejoin": "round",
						"stroke-width": "2.5",
						d: "M9 5l7 7-7 7"
					})]))];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="grid md:grid-cols-3 gap-6"><!--[-->`);
			ssrRenderList(news, (item) => {
				_push(`<article class="group bg-coffee-ivory rounded-3xl p-7 shadow-warm-sm hover:shadow-warm hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col"><div class="flex items-center justify-between mb-5"><span class="text-xs font-bold text-coffee-caramel bg-coffee-caramel/10 rounded-full px-3 py-1 group-hover:bg-coffee-caramel group-hover:text-coffee-ivory transition-colors">${ssrInterpolate(item.tag)}</span><time class="font-hand text-lg text-coffee-mid/70">${ssrInterpolate(item.date)}</time></div><h3 class="font-display text-coffee-espresso font-bold text-xl leading-snug mb-3 group-hover:text-coffee-caramel transition-colors">${ssrInterpolate(item.title)}</h3><p class="text-sm text-coffee-mid leading-relaxed">${ssrInterpolate(item.excerpt)}</p><div class="mt-6 flex items-center gap-2 text-sm font-bold text-coffee-caramel"> Read more <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7"></path></svg></div></article>`);
			});
			_push(`<!--]--></div></div></section>`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Home/Partials/News.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
//#endregion
export { _sfc_main as default };
