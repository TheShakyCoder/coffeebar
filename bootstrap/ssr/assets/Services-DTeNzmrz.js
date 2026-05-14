import { t as _sfc_main$1 } from "./HeartDivider-BidUuWGW.js";
import { ssrInterpolate, ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderStyle } from "vue/server-renderer";
import { mergeProps, useSSRContext } from "vue";
//#region resources/js/Pages/Home/Partials/Services.vue
var _sfc_main = {
	__name: "Services",
	__ssrInlineRender: true,
	setup(__props) {
		const menuItems = [
			{
				icon: "☕",
				title: "Espresso &amp; Coffee",
				desc: "From classic flat whites and lattes to single-origin pour overs — every cup crafted to order by our team.",
				tag: "Signature Roasts"
			},
			{
				icon: "🍵",
				title: "Specialty Teas",
				desc: "A curated selection of loose-leaf and blended teas, served properly, the way they deserve to be.",
				tag: "Loose Leaf"
			},
			{
				icon: "🍳",
				title: "Breakfasts",
				desc: "Full English, eggs your way, and toasted options — the perfect way to start any morning in style.",
				tag: "Served All Morning"
			},
			{
				icon: "🥗",
				title: "Light Lunches",
				desc: "Seasonal soups, freshly filled sandwiches, and daily specials made with locally sourced ingredients.",
				tag: "Daily Specials"
			},
			{
				icon: "🎂",
				title: "Homemade Cakes",
				desc: "Baked in-house and displayed proudly — rotating regularly. When they're gone, they're gone.",
				tag: "Baked Fresh Daily"
			},
			{
				icon: "🥂",
				title: "Afternoon Tea",
				desc: "Tiered stands, finger sandwiches, warm scones and prosecco — the full, glorious affair.",
				tag: "With or Without Prosecco"
			}
		];
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({
				id: "menu",
				class: "bg-coffee-cream py-24"
			}, _attrs))}><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="text-center mb-14"><p class="font-hand text-coffee-caramel text-3xl mb-1">what we serve</p><h2 class="font-display text-coffee-espresso font-extrabold" style="${ssrRenderStyle({ "font-size": "clamp(2rem, 4vw, 3rem)" })}"> Good food, great coffee. </h2>`);
			_push(ssrRenderComponent(_sfc_main$1, {
				align: "center",
				class: "mt-5 mb-4"
			}, null, _parent));
			_push(`<p class="font-hand text-coffee-mid text-2xl">made fresh, served with care</p></div><div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"><!--[-->`);
			ssrRenderList(menuItems, (item) => {
				_push(`<div class="group bg-coffee-ivory rounded-3xl p-8 text-center flex flex-col items-center shadow-warm-sm hover:shadow-warm hover:-translate-y-1 transition-all duration-300"><span class="grid place-items-center h-16 w-16 rounded-full bg-coffee-caramel/12 text-3xl mb-5 group-hover:bg-coffee-caramel/20 group-hover:scale-105 transition-all" aria-hidden="true">${ssrInterpolate(item.icon)}</span><h3 class="font-display text-coffee-espresso font-bold text-xl mb-3">${item.title ?? ""}</h3><p class="text-coffee-mid text-sm leading-relaxed mb-5">${ssrInterpolate(item.desc)}</p><span class="mt-auto text-xs font-bold text-coffee-caramel bg-coffee-caramel/10 rounded-full px-4 py-1.5 group-hover:bg-coffee-caramel group-hover:text-coffee-ivory transition-colors">${ssrInterpolate(item.tag)}</span></div>`);
			});
			_push(`<!--]--></div></div></section>`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Home/Partials/Services.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
//#endregion
export { _sfc_main as default };
