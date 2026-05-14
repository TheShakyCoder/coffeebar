import { n as _sfc_main$1, t as _sfc_main$2 } from "./Footer-DrWtd7SS.js";
import { Head, Link, usePage } from "@inertiajs/vue3";
import { ssrInterpolate, ssrRenderAttr, ssrRenderClass, ssrRenderComponent, ssrRenderList, ssrRenderStyle } from "vue/server-renderer";
import { createBlock, createTextVNode, createVNode, openBlock, toDisplayString, unref, useSSRContext, withCtx } from "vue";
//#region resources/js/Pages/Post/Index.vue
var _sfc_main = {
	__name: "Index",
	__ssrInlineRender: true,
	props: {
		posts: {
			type: Object,
			required: true
		},
		canLogin: { type: Boolean },
		canRegister: { type: Boolean }
	},
	setup(__props) {
		const props = __props;
		const navLinks = usePage().props.site.nav_links;
		const tagColours = [
			"bg-brand-100 text-brand-700",
			"bg-sky-100 text-sky-700",
			"bg-purple-100 text-purple-700",
			"bg-amber-100 text-amber-700",
			"bg-rose-100 text-rose-700"
		];
		function tagColour(index) {
			return tagColours[index % tagColours.length];
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			_push(ssrRenderComponent(unref(Head), { title: "News & Updates — Penwortham Lollipops" }, null, _parent));
			_push(`<div class="font-sans antialiased text-warm-800 bg-white">`);
			_push(ssrRenderComponent(_sfc_main$1, {
				navLinks: unref(navLinks),
				canLogin: __props.canLogin,
				canRegister: __props.canRegister
			}, null, _parent));
			_push(`<section class="relative overflow-hidden bg-gradient-to-br from-brand-600 via-brand-500 to-brand-700 text-white"><div class="absolute -top-16 -right-16 w-72 h-72 bg-brand-500/25 rounded-full blur-3xl pointer-events-none"></div><div class="absolute -bottom-20 -left-10 w-64 h-64 bg-brand-800/35 rounded-full blur-3xl pointer-events-none"></div><div class="absolute right-[-40px] top-1/2 w-72 h-72 pointer-events-none select-none" style="${ssrRenderStyle({ "transform": "translateY(-50%) rotate(15deg)" })}"><img src="/media/logo.png" alt="" class="w-full h-full object-contain opacity-20"></div><div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20"><nav class="flex items-center gap-2 text-white/50 text-xs mb-5"><a href="/" class="hover:text-white transition-colors">Home</a><svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg><span class="text-white/80">News &amp; Updates</span></nav><h1 class="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4"> News &amp; Updates </h1><p class="text-white/75 text-lg max-w-xl leading-relaxed"> The latest stories, announcements, and news from Penwortham Lollipops. </p></div><div class="absolute bottom-0 left-0 right-0"><svg viewBox="0 0 1440 48" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full"><path d="M0 48L60 40C120 32 240 16 360 12C480 8 600 16 720 20C840 24 960 24 1080 20C1200 16 1320 8 1380 4L1440 0V48H0Z" fill="white"></path></svg></div></section><section class="py-16 lg:py-20 bg-white"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">`);
			if (props.posts.total > 0) _push(`<p class="text-sm text-warm-400 mb-10"> Showing ${ssrInterpolate(props.posts.from)}–${ssrInterpolate(props.posts.to)} of ${ssrInterpolate(props.posts.total)} articles </p>`);
			else _push(`<!---->`);
			if (props.posts.data.length === 0) _push(`<div class="text-center py-24 px-6 bg-warm-50 rounded-2xl border border-warm-200"><span class="text-5xl block mb-4">📭</span><h2 class="font-display text-xl font-semibold text-warm-800 mb-2">Nothing here yet</h2><p class="text-warm-500 text-sm mb-6">Check back soon — we&#39;ll be posting news and updates regularly.</p><a href="/" class="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-600 text-white text-sm font-semibold rounded-xl hover:bg-brand-700 transition-colors"> Back to home </a></div>`);
			else {
				_push(`<div class="flex flex-col gap-5"><!--[-->`);
				ssrRenderList(props.posts.data, (post, index) => {
					_push(ssrRenderComponent(unref(Link), {
						key: post.id,
						href: `/news-updates/${post.slug}`,
						class: "group flex border border-warm-200 rounded-2xl overflow-hidden hover:border-brand-300 hover:shadow-lg transition-all duration-200"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								if (post.thumbnail_url) _push(`<div class="w-36 sm:w-48 shrink-0 self-stretch bg-warm-100 overflow-hidden"${_scopeId}><img${ssrRenderAttr("src", post.thumbnail_url)}${ssrRenderAttr("alt", post.title)} class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"${_scopeId}></div>`);
								else _push(`<div class="${ssrRenderClass([[index % 5 === 0 ? "bg-brand-500" : index % 5 === 1 ? "bg-sky-500" : index % 5 === 2 ? "bg-purple-500" : index % 5 === 3 ? "bg-amber-500" : "bg-rose-500"], "w-1.5 shrink-0"])}"${_scopeId}></div>`);
								_push(`<div class="flex flex-col sm:flex-row sm:items-center gap-4 flex-1 p-6"${_scopeId}><div class="sm:w-28 sm:shrink-0 sm:text-center"${_scopeId}><span class="${ssrRenderClass([tagColour(index), "px-2.5 py-1 rounded-full text-xs font-semibold"])}"${_scopeId}> News </span><time class="block text-xs text-warm-400 font-medium mt-2"${_scopeId}>${ssrInterpolate(post.created_at)}</time></div><div class="hidden sm:block w-px self-stretch bg-warm-100"${_scopeId}></div><div class="flex-1 min-w-0"${_scopeId}><h2 class="font-semibold text-warm-900 text-base leading-snug mb-2 group-hover:text-brand-700 transition-colors"${_scopeId}>${ssrInterpolate(post.title)}</h2><p class="text-sm text-warm-500 leading-relaxed"${_scopeId}>${ssrInterpolate(post.excerpt)}</p></div><div class="sm:shrink-0 flex items-center gap-1 text-xs font-semibold text-brand-600 whitespace-nowrap"${_scopeId}> Read article <svg class="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-150" fill="none" viewBox="0 0 24 24" stroke="currentColor"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"${_scopeId}></path></svg></div></div>`);
							} else return [post.thumbnail_url ? (openBlock(), createBlock("div", {
								key: 0,
								class: "w-36 sm:w-48 shrink-0 self-stretch bg-warm-100 overflow-hidden"
							}, [createVNode("img", {
								src: post.thumbnail_url,
								alt: post.title,
								class: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
							}, null, 8, ["src", "alt"])])) : (openBlock(), createBlock("div", {
								key: 1,
								class: ["w-1.5 shrink-0", [index % 5 === 0 ? "bg-brand-500" : index % 5 === 1 ? "bg-sky-500" : index % 5 === 2 ? "bg-purple-500" : index % 5 === 3 ? "bg-amber-500" : "bg-rose-500"]]
							}, null, 2)), createVNode("div", { class: "flex flex-col sm:flex-row sm:items-center gap-4 flex-1 p-6" }, [
								createVNode("div", { class: "sm:w-28 sm:shrink-0 sm:text-center" }, [createVNode("span", { class: ["px-2.5 py-1 rounded-full text-xs font-semibold", tagColour(index)] }, " News ", 2), createVNode("time", { class: "block text-xs text-warm-400 font-medium mt-2" }, toDisplayString(post.created_at), 1)]),
								createVNode("div", { class: "hidden sm:block w-px self-stretch bg-warm-100" }),
								createVNode("div", { class: "flex-1 min-w-0" }, [createVNode("h2", { class: "font-semibold text-warm-900 text-base leading-snug mb-2 group-hover:text-brand-700 transition-colors" }, toDisplayString(post.title), 1), createVNode("p", { class: "text-sm text-warm-500 leading-relaxed" }, toDisplayString(post.excerpt), 1)]),
								createVNode("div", { class: "sm:shrink-0 flex items-center gap-1 text-xs font-semibold text-brand-600 whitespace-nowrap" }, [createTextVNode(" Read article "), (openBlock(), createBlock("svg", {
									class: "w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-150",
									fill: "none",
									viewBox: "0 0 24 24",
									stroke: "currentColor"
								}, [createVNode("path", {
									"stroke-linecap": "round",
									"stroke-linejoin": "round",
									"stroke-width": "2",
									d: "M9 5l7 7-7 7"
								})]))])
							])];
						}),
						_: 2
					}, _parent));
				});
				_push(`<!--]--></div>`);
			}
			if (props.posts.last_page > 1) {
				_push(`<div class="mt-14 flex items-center justify-center gap-2">`);
				if (props.posts.prev_page_url) _push(ssrRenderComponent(unref(Link), {
					href: props.posts.prev_page_url,
					class: "inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-warm-700 border border-warm-200 rounded-xl hover:bg-warm-50 hover:border-warm-300 transition-colors"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"${_scopeId}></path></svg> Previous `);
						else return [(openBlock(), createBlock("svg", {
							class: "w-4 h-4",
							fill: "none",
							viewBox: "0 0 24 24",
							stroke: "currentColor"
						}, [createVNode("path", {
							"stroke-linecap": "round",
							"stroke-linejoin": "round",
							"stroke-width": "2",
							d: "M15 19l-7-7 7-7"
						})])), createTextVNode(" Previous ")];
					}),
					_: 1
				}, _parent));
				else _push(`<span class="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-warm-300 border border-warm-100 rounded-xl cursor-default"><svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg> Previous </span>`);
				_push(`<div class="flex items-center gap-1"><!--[-->`);
				ssrRenderList(props.posts.links.slice(1, -1), (link) => {
					_push(`<!--[-->`);
					if (link.url) _push(ssrRenderComponent(unref(Link), {
						href: link.url,
						class: ["w-9 h-9 flex items-center justify-center rounded-xl text-sm font-medium transition-colors", link.active ? "bg-brand-600 text-white shadow-sm" : "text-warm-600 hover:bg-warm-100 border border-warm-200"]
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`${ssrInterpolate(link.label)}`);
							else return [createTextVNode(toDisplayString(link.label), 1)];
						}),
						_: 2
					}, _parent));
					else _push(`<span class="w-9 h-9 flex items-center justify-center text-sm text-warm-300">${ssrInterpolate(link.label)}</span>`);
					_push(`<!--]-->`);
				});
				_push(`<!--]--></div>`);
				if (props.posts.next_page_url) _push(ssrRenderComponent(unref(Link), {
					href: props.posts.next_page_url,
					class: "inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-warm-700 border border-warm-200 rounded-xl hover:bg-warm-50 hover:border-warm-300 transition-colors"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(` Next <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"${_scopeId}></path></svg>`);
						else return [createTextVNode(" Next "), (openBlock(), createBlock("svg", {
							class: "w-4 h-4",
							fill: "none",
							viewBox: "0 0 24 24",
							stroke: "currentColor"
						}, [createVNode("path", {
							"stroke-linecap": "round",
							"stroke-linejoin": "round",
							"stroke-width": "2",
							d: "M9 5l7 7-7 7"
						})]))];
					}),
					_: 1
				}, _parent));
				else _push(`<span class="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-warm-300 border border-warm-100 rounded-xl cursor-default"> Next <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg></span>`);
				_push(`</div>`);
			} else _push(`<!---->`);
			_push(`</div></section>`);
			_push(ssrRenderComponent(_sfc_main$2, { navLinks: unref(navLinks) }, null, _parent));
			_push(`</div><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Post/Index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
//#endregion
export { _sfc_main as default };
