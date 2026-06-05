(function() {
    console.log("CRM SIDEBAR LOADED");

    const SIDEBAR_ID = "crm-custom-sidebar";
    const CRM_ROUTES = ["/app/lead", "/app/opportunity", "/app/lab-booking", "/app/crm-leads", "/app/crm-opportunities"];

    function is_crm_page() {
        const path = window.location.pathname;
        return CRM_ROUTES.some(function(route) { return path.startsWith(route); });
    }

    function remove_sidebar() {
        const existing = document.getElementById(SIDEBAR_ID);
        if (existing) existing.remove();
    }

    function update_active_links() {
        const currentPath = window.location.href;
        document.querySelectorAll("#" + SIDEBAR_ID + " a").forEach(function(link) {
            const href = link.getAttribute("href");
            link.classList.toggle("active", currentPath.includes(href.split("?")[0]));
        });
    }

    function create_sidebar() {
        if (document.getElementById(SIDEBAR_ID)) {
            update_active_links();
            return;
        }
        const sidebar = document.createElement("div");
        sidebar.id = SIDEBAR_ID;
        sidebar.innerHTML = `
            <div class="sb-brand">
                <div class="sb-brand-icon">🧪</div>
                <h4>Lab CRM</h4>
                <span>Razobyte.com</span>
            </div>
            <div class="sb-section">
                <div class="sb-section-label">CRM</div>
                <a href="/app/lead/view/list">👥 Leads</a>
                <a href="/app/lead/view/list?workflow_state=Follow-up+Pending">🔔 Follow-ups</a>
                <a href="/app/opportunity/view/list?company=Razobyte.com">📊 Opportunities</a>
            </div>
            <div class="sb-section">
                <div class="sb-section-label">Lab</div>
                <a href="/app/lab-booking/view/list">📅 Bookings</a>
            </div>
        `;
        document.body.appendChild(sidebar);
        update_active_links();
        console.log("CRM SIDEBAR CREATED");
    }

    function init() {
        if (is_crm_page()) {
            create_sidebar();
            document.body.classList.add("crm-page");
        } else {
            remove_sidebar();
            document.body.classList.remove("crm-page");
        }
    }

    // Page load
    window.addEventListener("load", init);
    document.addEventListener("DOMContentLoaded", init);

    // Frappe route change
    $(document).on("page-change", function() {
        setTimeout(init, 200);
    });

    // MutationObserver
    const observer = new MutationObserver(function() {
        if (is_crm_page() && !document.getElementById(SIDEBAR_ID)) {
            init();
        }
    });
    observer.observe(document.body, { childList: true, subtree: false });

    // Backup
    setInterval(function() {
        if (is_crm_page()) {
            if (!document.getElementById(SIDEBAR_ID)) init();
            else update_active_links();
        }
    }, 1000);

})();
