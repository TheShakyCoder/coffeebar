import { Link, usePage } from "@inertiajs/vue3";
import { ssrInterpolate, ssrRenderAttr, ssrRenderAttrs, ssrRenderClass, ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
import { createTextVNode, mergeProps, onMounted, onUnmounted, ref, toDisplayString, unref, useSSRContext, withCtx } from "vue";
//#region resources/js/Layouts/Partials/Header.vue
var _sfc_main$1 = {
	__name: "Header",
	__ssrInlineRender: true,
	props: {
		navLinks: Array,
		canLogin: Boolean,
		canRegister: Boolean,
		auth: Object
	},
	setup(__props) {
		const mobileMenuOpen = ref(false);
		const openDropdown = ref(null);
		function closeDropdowns() {
			openDropdown.value = null;
		}
		function handleClickOutside(e) {
			if (!e.target.closest("nav")) closeDropdowns();
		}
		onMounted(() => document.addEventListener("click", handleClickOutside));
		onUnmounted(() => document.removeEventListener("click", handleClickOutside));
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<header${ssrRenderAttrs(_attrs)}><nav class="sticky top-0 z-50 bg-coffee-ivory/95 backdrop-blur shadow-warm-sm"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="flex h-[76px] items-center justify-between"><a href="/" class="flex items-center gap-3 shrink-0 group"><span class="relative inline-flex h-12 w-12 rounded-full ring-2 ring-coffee-caramel/30 group-hover:ring-coffee-gold transition-all overflow-hidden shadow-warm-sm"><img src="/media/logo.png" alt="Bonbons Coffee Bar" class="h-full w-full object-cover scale-110"></span><span class="hidden sm:flex flex-col leading-none"><span class="font-display italic text-coffee-espresso text-lg font-extrabold tracking-tight">Bonbons</span><span class="font-hand text-coffee-caramel text-base leading-none mt-0.5">coffee bar · Penwortham</span></span></a><div class="hidden lg:flex items-center gap-1"><!--[-->`);
			ssrRenderList(__props.navLinks, (link, idx) => {
				_push(`<div class="relative group">`);
				if (!link.children || link.children.length === 0) _push(ssrRenderComponent(unref(Link), {
					href: link.href,
					class: "px-4 py-2 text-sm font-bold text-coffee-mid hover:text-coffee-espresso hover:bg-coffee-caramel/10 rounded-full transition-colors"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`${ssrInterpolate(link.label)}`);
						else return [createTextVNode(toDisplayString(link.label), 1)];
					}),
					_: 2
				}, _parent));
				else _push(`<button type="button" class="px-4 py-2 text-sm font-bold text-coffee-mid hover:text-coffee-espresso hover:bg-coffee-caramel/10 rounded-full transition-colors flex items-center gap-1">${ssrInterpolate(link.label)} <svg class="${ssrRenderClass([{ "rotate-180": openDropdown.value === idx }, "w-3.5 h-3.5 transition-transform"])}" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path></svg></button>`);
				if (link.children && link.children.length > 0 && openDropdown.value === idx) {
					_push(`<div class="absolute left-0 top-full mt-2 w-52 bg-coffee-ivory rounded-2xl shadow-warm border border-coffee-caramel/10 p-1.5"><!--[-->`);
					ssrRenderList(link.children, (child, cidx) => {
						_push(ssrRenderComponent(unref(Link), {
							key: cidx,
							href: child.href,
							class: "block px-3 py-2.5 text-sm text-coffee-mid hover:text-coffee-espresso hover:bg-coffee-caramel/10 rounded-xl transition-colors"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`${ssrInterpolate(child.label)}`);
								else return [createTextVNode(toDisplayString(child.label), 1)];
							}),
							_: 2
						}, _parent));
					});
					_push(`<!--]--></div>`);
				} else _push(`<!---->`);
				_push(`</div>`);
			});
			_push(`<!--]--></div><div class="hidden lg:flex items-center gap-4">`);
			if (__props.canLogin && !_ctx.$page.props.auth?.user) _push(ssrRenderComponent(unref(Link), {
				href: _ctx.route("login"),
				class: "text-sm font-bold text-coffee-caramel hover:text-coffee-espresso transition-colors"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Login`);
					else return [createTextVNode("Login")];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
			if (__props.canRegister && !_ctx.$page.props.auth?.user) _push(ssrRenderComponent(unref(Link), {
				href: _ctx.route("register"),
				class: "text-sm font-bold text-coffee-caramel hover:text-coffee-espresso transition-colors"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Register`);
					else return [createTextVNode("Register")];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
			if (__props.canLogin && _ctx.$page.props.auth?.user) _push(ssrRenderComponent(unref(Link), {
				href: _ctx.route("dashboard"),
				class: "text-sm font-bold text-coffee-caramel hover:text-coffee-espresso transition-colors"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Dashboard`);
					else return [createTextVNode("Dashboard")];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
			_push(`<a href="#contact" class="px-6 py-2.5 rounded-full bg-coffee-caramel text-coffee-ivory text-sm font-bold hover:bg-coffee-gold hover:text-coffee-espresso transition-all shadow-warm-sm hover:-translate-y-0.5">Pop in &amp; see us</a></div><button class="lg:hidden p-2 text-coffee-espresso hover:text-coffee-caramel transition-colors"${ssrRenderAttr("aria-expanded", mobileMenuOpen.value)} aria-label="Toggle menu">`);
			if (!mobileMenuOpen.value) _push(`<svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>`);
			else _push(`<svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>`);
			_push(`</button></div></div>`);
			if (mobileMenuOpen.value) {
				_push(`<div class="lg:hidden border-t border-coffee-caramel/15 bg-coffee-ivory px-4 pb-5 pt-3 space-y-1"><!--[-->`);
				ssrRenderList(__props.navLinks, (link, idx) => {
					_push(`<!--[-->`);
					if (!link.children || link.children.length === 0) _push(`<a${ssrRenderAttr("href", link.href)} class="block px-4 py-2.5 text-sm font-bold text-coffee-mid hover:text-coffee-espresso hover:bg-coffee-caramel/10 rounded-xl transition-colors">${ssrInterpolate(link.label)}</a>`);
					else {
						_push(`<div><button class="w-full text-left px-4 py-2.5 text-sm font-bold text-coffee-mid hover:text-coffee-espresso hover:bg-coffee-caramel/10 rounded-xl transition-colors flex items-center justify-between">${ssrInterpolate(link.label)} <svg class="${ssrRenderClass([{ "rotate-180": openDropdown.value === idx }, "w-3.5 h-3.5 transition-transform"])}" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path></svg></button>`);
						if (openDropdown.value === idx) {
							_push(`<div class="ml-3 mt-0.5 border-l-2 border-coffee-caramel/20 pl-4 space-y-0.5"><!--[-->`);
							ssrRenderList(link.children, (child, cidx) => {
								_push(`<a${ssrRenderAttr("href", child.href)} class="block py-2 text-sm text-coffee-mid/80 hover:text-coffee-caramel transition-colors">${ssrInterpolate(child.label)}</a>`);
							});
							_push(`<!--]--></div>`);
						} else _push(`<!---->`);
						_push(`</div>`);
					}
					_push(`<!--]-->`);
				});
				_push(`<!--]--><div class="pt-3 border-t border-coffee-caramel/15 flex flex-col gap-2">`);
				if (__props.canLogin && !_ctx.$page.props.auth?.user) _push(ssrRenderComponent(unref(Link), {
					href: _ctx.route("login"),
					class: "block text-center py-2 text-sm font-bold text-coffee-caramel hover:text-coffee-espresso transition-colors"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Login`);
						else return [createTextVNode("Login")];
					}),
					_: 1
				}, _parent));
				else _push(`<!---->`);
				_push(`<a href="#contact" class="block text-center py-3 rounded-full bg-coffee-caramel text-coffee-ivory text-sm font-bold hover:bg-coffee-gold hover:text-coffee-espresso transition-all">Pop in &amp; see us</a></div></div>`);
			} else _push(`<!---->`);
			_push(`</nav></header>`);
		};
	}
};
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Layouts/Partials/Header.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
//#endregion
//#region resources/js/Layouts/Partials/Footer.vue
var _sfc_main = {
	__name: "Footer",
	__ssrInlineRender: true,
	props: { navLinks: { type: Array } },
	setup(__props) {
		const page = usePage();
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<footer${ssrRenderAttrs(mergeProps({ class: "bg-coffee-espresso" }, _attrs))}><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16"><div class="grid md:grid-cols-4 gap-10 mb-10"><div class="md:col-span-2"><div class="flex items-center gap-4 mb-5"><span class="relative inline-flex h-16 w-16 rounded-full ring-2 ring-coffee-caramel/40 overflow-hidden shadow-warm-sm"><img src="/media/logo.png" alt="Bonbons Coffee Bar" class="h-full w-full object-cover scale-110"></span><div class="leading-tight"><p class="font-display italic text-coffee-cream text-2xl font-extrabold">Bonbons</p><p class="font-hand text-coffee-gold text-lg leading-none mt-0.5">coffee bar · Penwortham</p></div></div><p class="text-coffee-cream/55 text-sm leading-relaxed max-w-xs"> An atmospheric coffee bar and village tea rooms in the heart of Penwortham, serving quality coffee, specialty teas, homemade cakes, and afternoon teas. </p></div><div><p class="font-hand text-coffee-gold text-2xl mb-3">have a look around</p><ul class="space-y-2"><!--[-->`);
			ssrRenderList(__props.navLinks, (link) => {
				_push(`<li><a${ssrRenderAttr("href", link.href)} class="text-coffee-cream/55 text-sm hover:text-coffee-gold transition-colors">${ssrInterpolate(link.label)}</a></li>`);
			});
			_push(`<!--]--></ul></div><div><p class="font-hand text-coffee-gold text-2xl mb-3">get in touch</p><ul class="space-y-2 text-sm text-coffee-cream/55 mb-6"><li><a${ssrRenderAttr("href", "tel:" + unref(page).props.site.telephone)} class="hover:text-coffee-gold transition-colors">${ssrInterpolate(unref(page).props.site.telephone)}</a></li>`);
			if (unref(page).props.site.email) _push(`<li><a${ssrRenderAttr("href", "mailto:" + unref(page).props.site.email)} class="hover:text-coffee-gold transition-colors">${ssrInterpolate(unref(page).props.site.email)}</a></li>`);
			else _push(`<!---->`);
			_push(`<li class="text-coffee-cream/40 text-xs pt-1 leading-relaxed">${unref(page).props.site.opening_times ?? ""}</li></ul><p class="font-hand text-coffee-gold text-2xl mb-2.5">say hi online</p><div class="flex gap-3"><a${ssrRenderAttr("href", unref(page).props.site.social?.instagram)} target="_blank" rel="noopener" class="w-10 h-10 bg-coffee-cream/5 rounded-full flex items-center justify-center text-coffee-gold hover:bg-coffee-caramel hover:text-coffee-ivory transition-colors" aria-label="Instagram"><svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"></path></svg></a><a${ssrRenderAttr("href", unref(page).props.site.social?.facebook)} target="_blank" rel="noopener" class="w-10 h-10 bg-coffee-cream/5 rounded-full flex items-center justify-center text-coffee-gold hover:bg-coffee-caramel hover:text-coffee-ivory transition-colors" aria-label="Facebook"><svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path></svg></a></div></div></div><div class="pt-8 border-t border-coffee-caramel/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-coffee-cream/35"><p class="flex items-center gap-1.5"> © Bonbons Coffee Bar ${ssrInterpolate((/* @__PURE__ */ new Date()).getFullYear())}. Made with <svg class="w-3.5 h-3.5 text-coffee-caramel inline animate-heartbeat" viewBox="0 0 24 24" fill="currentColor" aria-label="love"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path></svg> in Penwortham. </p><div class="flex gap-5"><a href="#" class="hover:text-coffee-cream/70 transition-colors">Privacy Policy</a><a href="#" class="hover:text-coffee-cream/70 transition-colors">Terms of Use</a></div></div></div></footer>`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Layouts/Partials/Footer.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
//#endregion
export { _sfc_main$1 as n, _sfc_main as t };
