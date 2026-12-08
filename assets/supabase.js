/* Tiny Supabase client using plain fetch (no SDK needed).
   REST: /rest/v1/<table>  |  Auth: /auth/v1/token (password grant) */
(function () {
  var C = window.SK_CONFIG;
  var KEY = "sk_admin_session";

  function headers(auth) {
    var h = { "apikey": C.SUPABASE_ANON_KEY, "Content-Type": "application/json" };
    if (auth) h["Authorization"] = "Bearer " + auth;
    return h;
  }
  function session() {
    try { return JSON.parse(sessionStorage.getItem(KEY) || "null"); } catch (e) { return null; }
  }
  function saveSession(s) { sessionStorage.setItem(KEY, JSON.stringify(s)); }
  function clearSession() { sessionStorage.removeItem(KEY); }

  async function rest(path, opts) {
    opts = opts || {};
    var res = await fetch(C.SUPABASE_URL + "/rest/v1/" + path, {
      method: opts.method || "GET",
      headers: headers(opts.auth || (session() && session().access_token)),
      body: opts.body ? JSON.stringify(opts.body) : undefined
    });
    var text = await res.text();
    var data = null;
    try { data = JSON.parse(text); } catch (e) { data = text; }
    if (!res.ok) {
      var msg = (data && data.message) || (data && data.error_description) || ("Request failed (" + res.status + ")");
      throw new Error(msg);
    }
    return data;
  }

  window.SK = {
    session: session,
    saveSession: saveSession,
    clearSession: clearSession,
    isAdmin: function () { var s = session(); return !!(s && s.access_token); },

    signIn: async function (email, password) {
      var res = await fetch(C.SUPABASE_URL + "/auth/v1/token?grant_type=password", {
        method: "POST",
        headers: headers(false),
        body: JSON.stringify({ email: email, password: password })
      });
      var data = await res.json();
      if (!res.ok) throw new Error(data.error_description || data.msg || "Login failed. Check your email and password.");
      saveSession(data);
      return data;
    },
    signOut: async function () {
      var s = session();
      if (s && s.access_token) {
        try { await fetch(C.SUPABASE_URL + "/auth/v1/logout", { method: "POST", headers: headers(s.access_token) }); } catch (e) {}
      }
      clearSession();
    },

    // Public reads
    getPosts: function () {
      return rest("site_posts?select=*&published=eq.true&order=created_at.desc");
    },
    getPostBySlug: function (slug) {
      return rest("site_posts?select=*&slug=eq." + encodeURIComponent(slug) + "&published=eq.true&limit=1");
    },
    // Public inserts (RLS allows anon insert)
    addBooking: function (row) {
      return rest("site_bookings", { method: "POST", body: row, auth: C.SUPABASE_ANON_KEY });
    },
    addMessage: function (row) {
      return rest("site_messages", { method: "POST", body: row, auth: C.SUPABASE_ANON_KEY });
    },
    // Admin (needs signed-in session)
    adminPosts: function () {
      return rest("site_posts?select=*&order=created_at.desc");
    },
    createPost: function (row) {
      return rest("site_posts", { method: "POST", body: row });
    },
    updatePost: function (id, row) {
      return rest("site_posts?id=eq." + id, { method: "PATCH", body: row });
    },
    deletePost: function (id) {
      return rest("site_posts?id=eq." + id, { method: "DELETE" });
    },
    adminBookings: function () {
      return rest("site_bookings?select=*&order=created_at.desc&limit=100");
    },
    adminMessages: function () {
      return rest("site_messages?select=*&order=created_at.desc&limit=100");
    }
  };
})();
