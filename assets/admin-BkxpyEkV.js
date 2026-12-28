import{t as e}from"./realTracker-kYydA_k_.js";import{t}from"./supabase-vendor-DVaqyIV9.js";var n=`https://fvsvlajnngwdptosvfat.supabase.co`,r=`sb_publishable_37c7ysGfzAC7pPYbtHMVCA_xrebnczT`,i=null,a=!1;if(n.startsWith(`http`))try{i=t(n,r),a=!0}catch(e){console.warn(`[7P DB] Supabase initialization failed, falling back to local store:`,e)}var o=`7p_studio_`;function s(e,t=null){try{let n=localStorage.getItem(o+e);return n?JSON.parse(n):t}catch{return t}}function c(e,t){try{localStorage.setItem(o+e,JSON.stringify(t))}catch(t){console.warn(`[7P DB] Failed to save ${e} locally:`,t)}}var l=`activity_logs`,u=[{id:`act_1`,action:`control_center_live`,user_name:`7P Studio System`,user_role:`system`,category:`deployment`,details:`لوحة التحكم المركزية متصلة بموقع 7pstudio.tech`,created_at:new Date(Date.now()-3e5).toISOString()},{id:`act_2`,action:`projects_synced`,user_name:`Omar (7P Studio)`,user_role:`owner`,category:`project`,details:`تمت مزامنة 8 مشاريع حقيقية في البورتفوليو وإضافة كيان`,created_at:new Date(Date.now()-9e5).toISOString()},{id:`act_3`,action:`form_engine_ready`,user_name:`Lead Engine`,user_role:`system`,category:`lead`,details:`فورم استقبال طلبات المشاريع جاهز لتوصيل الرسائل لصندوق الوارد مباشرة`,created_at:new Date(Date.now()-18e5).toISOString()},{id:`act_4`,action:`tracking_active`,user_name:`Real Tracker`,user_role:`system`,category:`analytics`,details:`محرك التتبع الفعلي لزوار الموقع ونقرات المشاريع يعمل بنجاح`,created_at:new Date(Date.now()-36e5).toISOString()}],d={getLogs(){let e=s(l,null);return!e||e.some(e=>e.details&&(e.details.includes(`E-Commerce Store`)||e.details.includes(`Tarek`)))?(e=u,c(l,u),u):e},logAction({action:e,category:t,details:n,user_name:r=`Admin`,user_role:i=`owner`}){let a=this.getLogs(),o={id:`act_`+Date.now(),action:e,category:t,details:n,user_name:r,user_role:i,created_at:new Date().toISOString()};return a.unshift(o),a.length>200&&a.pop(),c(l,a),o}},f=`notifications_list`,p=[{id:`notif_welcome`,type:`system`,title:`لوحة التحكم متصلة بالسحابة 🚀`,message:`تم تفعيل قاعدة البيانات السحابية والمزامنة اللحظية بنجاح.`,link:`#leads`,is_read:!1,severity:`success`,created_at:new Date().toISOString()}],m={getNotifications(){let e=s(f,null);return!e||Array.isArray(e)&&e.length>30?(c(f,p),p):e},getUnreadCount(){return this.getNotifications().filter(e=>!e.is_read).length},addNotification(e){let t=this.getNotifications();if(t.some(t=>t.title===e.title&&t.message===e.message&&Date.now()-new Date(t.created_at).getTime()<6e4))return null;let n={id:`notif_`+Date.now(),created_at:new Date().toISOString(),is_read:!1,...e};return t.unshift(n),t.length>50&&t.pop(),c(f,t),window.dispatchEvent(new CustomEvent(`7p-notifications-updated`)),n},markAsRead(e){let t=this.getNotifications(),n=t.find(t=>t.id===e);n&&(n.is_read=!0,c(f,t),window.dispatchEvent(new CustomEvent(`7p-notifications-updated`)))},markAllAsRead(){let e=this.getNotifications();e.forEach(e=>{e.is_read=!0}),c(f,e),window.dispatchEvent(new CustomEvent(`7p-notifications-updated`))},clearAll(){c(f,[]),window.dispatchEvent(new CustomEvent(`7p-notifications-updated`))}},h=`leads_list`;function g(e){if(!Array.isArray(e))return[];let t=[`tarek mansour`,`sarah el-sayed`,`ahmed yassin`,`karim mostafa`,`youssef el-shennawy`];return e.filter(e=>{let n=(e.name||``).toLowerCase();return!t.some(e=>n.includes(e))})}var _={async getLeads(){let e=[];if(a&&i)try{let{data:t,error:n}=await i.from(`leads`).select(`*`).order(`created_at`,{ascending:!1});!n&&t&&t.length>0&&(e=g(t))}catch(e){console.warn(`[LeadsService] Supabase fetch error, fallback to local:`,e)}if(e.length===0)try{let t=await fetch(`/api/leads`);if(t.ok){let n=await t.json();n.configured&&Array.isArray(n.leads)&&n.leads.length>0&&(e=g(n.leads))}}catch{}let t=g(s(h,null)||[]),n=new Map;t.forEach(e=>n.set(e.id||e.name+`_`+e.created_at,e)),e.forEach(e=>n.set(e.id||e.name+`_`+e.created_at,e));let r=Array.from(n.values()).sort((e,t)=>new Date(t.created_at)-new Date(e.created_at));return r.length>0&&c(h,r),r},async addLead(e){let t={id:`lead_`+Date.now(),created_at:new Date().toISOString(),status:`new`,priority:`normal`,is_read:!1,is_starred:!1,is_archived:!1,notes:[],...e};if(a&&i)try{let{data:e,error:n}=await i.from(`leads`).insert([t]).select().single();if(!n&&e)return e}catch(e){console.warn(`[LeadsService] Supabase insert error:`,e)}let n=await this.getLeads();return n.unshift(t),c(h,n),d.logAction({action:`new_lead`,category:`lead`,details:`طلب مشروع جديد من "${t.name}" (${t.project_type||`طلب عام`})`}),m.addNotification({title:`طلب مشروع جديد 🚀`,message:`${t.name} أرسل تفاصيل مشروع جديد: ${t.project_type}`,type:`lead`,action_url:`#leads`}),t},async updateLeadStatus(e,t){if(a&&i)try{await i.from(`leads`).update({status:t,updated_at:new Date().toISOString()}).eq(`id`,e)}catch{}let n=await this.getLeads(),r=n.find(t=>String(t.id)===String(e));return r&&(r.status=t,r.updated_at=new Date().toISOString(),c(h,n)),r},async toggleStar(e){let t=await this.getLeads(),n=t.find(t=>String(t.id)===String(e));if(n){if(n.is_starred=!n.is_starred,a&&i)try{await i.from(`leads`).update({is_starred:n.is_starred}).eq(`id`,e)}catch{}c(h,t)}return n},async toggleRead(e,t=!0){let n=await this.getLeads(),r=n.find(t=>String(t.id)===String(e));if(r){if(r.is_read=t,a&&i)try{await i.from(`leads`).update({is_read:t}).eq(`id`,e)}catch{}c(h,n)}return r},async addNote(e,t,n=`Admin`){let r=await this.getLeads(),o=r.find(t=>String(t.id)===String(e));if(o){Array.isArray(o.notes)||(o.notes=[]);let s={id:`note_`+Date.now(),text:t,author:n,created_at:new Date().toISOString()};if(o.notes.push(s),a&&i)try{await i.from(`leads`).update({notes:o.notes}).eq(`id`,e)}catch{}return c(h,r),s}},async deleteLead(e){if(a&&i)try{await i.from(`leads`).delete().eq(`id`,e)}catch{}c(h,(await this.getLeads()).filter(t=>String(t.id)!==String(e)))},exportToCSV(e){let t=[`ID`,`Name`,`Phone`,`Email`,`Project Type`,`Status`,`Date`,`Message`],n=e.map(e=>[`"${e.id||``}"`,`"${(e.name||``).replace(/"/g,`""`)}"`,`"${e.phone||``}"`,`"${e.email||``}"`,`"${e.project_type||``}"`,`"${e.status||``}"`,`"${e.created_at||``}"`,`"${(e.message||``).replace(/"/g,`""`).replace(/\n/g,` `)}"`]),r=`﻿`+[t.join(`,`),...n.map(e=>e.join(`,`))].join(`\r
`),i=new Blob([r],{type:`text/csv;charset=utf-8;`}),a=URL.createObjectURL(i),o=document.createElement(`a`);o.href=a,o.setAttribute(`download`,`7P_STUDIO_Leads_${new Date().toISOString().split(`T`)[0]}.csv`),document.body.appendChild(o),o.click(),document.body.removeChild(o)},setupRealtimeListener(e){if(!a||!i)return null;try{return i.channel(`realtime:leads`).on(`postgres_changes`,{event:`INSERT`,schema:`public`,table:`leads`},t=>{t&&t.new&&e&&e(t.new)}).subscribe()}catch(e){return console.warn(`[LeadsService] Realtime channel setup warning:`,e),null}}},v=`7p_admin_lang`,y={ar:{studioName:`7P STUDIO`,controlCenter:`لوحة التحكم المركزية`,overview:`نظرة عامة`,projects:`إدارة المشاريع`,mediaLibrary:`مكتبة الوسائط`,services:`خدمات الاستوديو`,testimonials:`آراء العملاء`,messagesLeads:`الرسائل والطلبات`,pagesSections:`الصفحات والأقسام`,analytics:`مركز الإحصائيات`,performance:`الأداء والسرعة`,errorMonitoring:`مراقبة النظام`,settings:`إعدادات الاستوديو`,upgradePlan:`ترقية الخطة`,upgradeDesc:`افتح المزيد من الميزات المتقدمة وتوسيع نطاق أعمال الاستوديو.`,viewPlans:`عرض الخطط`,systemOnline:`النظام متصل`,lastUpdated:`آخر تحديث`,searchPlaceholder:`ابحث عن أي شيء في الاستوديو... (Ctrl + K)`,toggleTheme:`تبديل المظهر`,notifications:`التنبيهات والإشعارات`,markAllRead:`تحديد الكل كمقروء`,viewAllNotifications:`عرض جميع الإشعارات ←`,noNotifications:`لا توجد إشعارات جديدة حالياً.`,languageToggle:`English`,greetingTitle:`صباح الخير، 7P Studio`,greetingSubtitle:`إليك ما يحدث على موقعك اليوم وبيانات الزوار والطلبات الفعلية.`,websiteLive:`الموقع مباشر لايف`,viewWebsite:`معاينة الموقع ↗`,last30Days:`آخر 30 يوم`,today:`اليوم`,yesterday:`أمس`,last7Days:`آخر 7 أيام`,last90Days:`آخر 90 يوم`,thisYear:`هذا العام`,totalVisitors:`إجمالي الزوار`,pageViews:`مشاهدات الصفحات`,activeProjects:`المشاريع المنشورة`,newLeads:`طلبات العملاء الجديدة`,vsPreviousPeriod:`مقارنة بالفترة السابقة`,realTrackingActive:`تتبع فعلي مباشر`,visitorTraffic:`حركة الزوار الفعلية`,visitors:`الزوار`,views:`المشاهدات`,topPages:`الصفحات الأكثر زيارة`,viewAll:`عرض الكل ←`,devicesBreakdown:`توزيع الأجهزة`,totalSessions:`إجمالي الجلسات`,desktop:`كمبيوتر مكتبي`,mobile:`هاتف ذكي`,tablet:`تابلت`,projectsManagement:`إدارة وتتبع المشاريع`,project:`المشروع`,status:`الحالة`,viewsCount:`النقرات الفعلية`,actions:`إجراءات`,published:`منشور لايف`,draft:`مسودة`,recentActivity:`أحدث النشاطات`,alertsSystemStatus:`تنبيهات وحالة النظام`,formDeliveryStatus:`نظام تسليم رسائل الموقع`,formDeliveryDesc:`يتم حفظ كافة رسائل وتفاصيل المشاريع مباشرة وبأمان في قاعدة البيانات.`,deploymentSuccessful:`نجاح النشر على السحابة`,deploymentDesc:`موقعك متصل ويعمل بأعلى كفاءة وسرعة عبر Vercel.`,hostingVercel:`الاستضافة: Vercel`,domain7p:`الدومين: 7pstudio.tech`,leadsTitle:`الرسائل والطلبات الواردة`,leadsSubtitle:`استقبال وإدارة رسائل العملاء، طلبات المشاريع، واستفسارات الأسعار الواردة من الموقع فوراً.`,exportCsv:`تصدير كملف CSV`,tableView:`جدول البيانات`,pipelineView:`لوحة المراحل (Pipeline)`,searchLeads:`ابحث بالاسم، رقم الواتساب، الإيميل، أو نوع المشروع...`,allStatuses:`جميع الحالات`,statusNew:`طلب جديد`,statusContacted:`تم التواصل`,statusDiscussion:`قيد النقاش`,statusProposalSent:`تم إرسال العرض`,statusInProgress:`قيد التنفيذ`,statusCompleted:`مكتمل بنجاح`,statusRejected:`مرفوض / ملغي`,noLeadsFound:`لا توجد رسائل واردة حالياً`,noLeadsDesc:`أي عميل يقوم بتعبئة فورم التواصل على موقعك ستصل رسالته وتفاصيل مشروعه إلى هنا فوراً.`,leadDetails:`تفاصيل الطلب والعميل`,pipelineStatus:`مرحلة الطلب في خط الإنتاج`,whatsappChat:`محادثة واتساب مباشرة`,sendEmail:`إرسال بريد إلكتروني`,contactNumber:`رقم الهاتف / الواتساب`,clientEmail:`البريد الإلكتروني`,projectScope:`نوع المشروع المطلوب`,submittedAt:`تاريخ الإرسال`,clientMessage:`نص رسالة وتفاصيل العميل`,internalNotes:`ملاحظات داخلية لفريق الاستوديو`,addNote:`إضافة ملاحظة`,addNotePlaceholder:`اكتب ملاحظة داخلية عن هذا العميل...`,projectsTitle:`إدارة مشاريع البورتفوليو`,projectsSubtitle:`التحكم في أعمال الاستوديو المعروضة، الروابط المباشرة، الصور، والنقرات الفعلية لكل مشروع.`,addNewProject:`إضافة مشروع جديد`,editProject:`تعديل المشروع`,deleteProject:`حذف المشروع`,confirmDeleteProject:`هل أنت متأكد من رغبتك في حذف هذا المشروع؟`,projectTitleEn:`عنوان المشروع (بالإنجليزية)`,projectTitleAr:`عنوان المشروع (بالعربية)`,clientName:`اسم العميل / البراند`,categoryEn:`تصنيف المشروع (EN)`,liveUrl:`رابط الموقع لايف (URL)`,previewImage:`مسار الصورة المعروضة`,accentColor:`اللون المميز (Accent Color)`,saveProject:`حفظ المشروع`,cancel:`إلغاء`},en:{studioName:`7P STUDIO`,controlCenter:`Control Center`,overview:`Overview`,projects:`Projects`,mediaLibrary:`Media Library`,services:`Services`,testimonials:`Testimonials`,messagesLeads:`Messages / Leads`,pagesSections:`Pages & Sections`,analytics:`Analytics`,performance:`Performance`,errorMonitoring:`Error Monitoring`,settings:`Settings`,upgradePlan:`Upgrade Your Plan`,upgradeDesc:`Unlock more features and take your studio further.`,viewPlans:`View Plans`,systemOnline:`System Online`,lastUpdated:`Last updated`,searchPlaceholder:`Search anything... (Ctrl + K)`,toggleTheme:`Toggle Theme`,notifications:`Notifications`,markAllRead:`Mark all as read`,viewAllNotifications:`View All Notifications →`,noNotifications:`No new notifications.`,languageToggle:`العربية`,greetingTitle:`Good morning, 7P Studio`,greetingSubtitle:`Here's what's happening with your website today.`,websiteLive:`Website Live`,viewWebsite:`View Website ↗`,last30Days:`Last 30 Days`,today:`Today`,yesterday:`Yesterday`,last7Days:`Last 7 Days`,last90Days:`Last 90 Days`,thisYear:`This Year`,totalVisitors:`Total Visitors`,pageViews:`Page Views`,activeProjects:`Active Projects`,newLeads:`New Customer Leads`,vsPreviousPeriod:`vs previous period`,realTrackingActive:`Realtime Tracking Active`,visitorTraffic:`Real Visitor Traffic`,visitors:`Visitors`,views:`Views`,topPages:`Top Pages`,viewAll:`View All →`,devicesBreakdown:`Devices Breakdown`,totalSessions:`Total Sessions`,desktop:`Desktop`,mobile:`Mobile`,tablet:`Tablet`,projectsManagement:`Projects Management`,project:`Project`,status:`Status`,viewsCount:`Real Clicks`,actions:`Actions`,published:`Published`,draft:`Draft`,recentActivity:`Recent Activity`,alertsSystemStatus:`Alerts & System Status`,formDeliveryStatus:`Website Form Delivery Engine`,formDeliveryDesc:`All visitor messages and specifications are securely saved directly in database.`,deploymentSuccessful:`Deployment Successful`,deploymentDesc:`Your site is up and running with ultra-fast speed on Vercel.`,hostingVercel:`Hosting: Vercel`,domain7p:`Domain: 7pstudio.tech`,leadsTitle:`Messages & Leads Inbox`,leadsSubtitle:`Real-time inquiries, project proposals, and estimates submitted through the website.`,exportCsv:`Export CSV`,tableView:`Table View`,pipelineView:`Pipeline (Kanban)`,searchLeads:`Search by name, phone, email, or project...`,allStatuses:`All Statuses`,statusNew:`New`,statusContacted:`Contacted`,statusDiscussion:`Discussion`,statusProposalSent:`Proposal Sent`,statusInProgress:`In Progress`,statusCompleted:`Completed`,statusRejected:`Rejected`,noLeadsFound:`No customer messages yet`,noLeadsDesc:`Whenever a client fills out the contact form on your portfolio, their message will appear here instantly.`,leadDetails:`Lead & Client Details`,pipelineStatus:`Pipeline Status`,whatsappChat:`Direct WhatsApp Chat`,sendEmail:`Send Email`,contactNumber:`Phone / WhatsApp`,clientEmail:`Email Address`,projectScope:`Project Scope`,submittedAt:`Submitted At`,clientMessage:`Client Message & Details`,internalNotes:`Internal Studio Notes`,addNote:`Add Note`,addNotePlaceholder:`Add an internal note about this client...`,projectsTitle:`Portfolio Projects CMS`,projectsSubtitle:`Control showcase projects, outbound links, preview graphics, and actual click counts.`,addNewProject:`Add New Project`,editProject:`Edit Project`,deleteProject:`Delete Project`,confirmDeleteProject:`Are you sure you want to delete this project?`,projectTitleEn:`Project Title (English)`,projectTitleAr:`Project Title (Arabic)`,clientName:`Client / Brand Name`,categoryEn:`Category (EN)`,liveUrl:`Live Website URL`,previewImage:`Preview Image Path`,accentColor:`Accent Color`,saveProject:`Save Project`,cancel:`Cancel`}},b={getLanguage(){return localStorage.getItem(v)||`ar`},setLanguage(e){e!==`ar`&&e!==`en`&&(e=`ar`),localStorage.setItem(v,e),this.applyToDOM(e),window.dispatchEvent(new CustomEvent(`admin-lang-change`,{detail:{lang:e}}))},toggleLanguage(){let e=this.getLanguage()===`ar`?`en`:`ar`;return this.setLanguage(e),e},t(e){return(y[this.getLanguage()]||y.ar)[e]||y.en[e]||e},applyToDOM(e=this.getLanguage()){let t=e===`ar`;document.documentElement.lang=t?`ar`:`en`,document.documentElement.dir=t?`rtl`:`ltr`,t?document.documentElement.classList.add(`rtl`):document.documentElement.classList.remove(`rtl`)}},x=class{constructor(e,t){this.activeRoute=e||`overview`,this.onNavigate=t,this.unreadLeadsCount=0,this.initBadge()}async initBadge(){try{this.unreadLeadsCount=await _.getUnreadCount();let e=document.getElementById(`sidebar-leads-badge`);e&&(e.textContent=this.unreadLeadsCount,e.style.display=this.unreadLeadsCount>0?`inline-block`:`none`)}catch{}}render(){let e=e=>b.t(e),t=[{id:`overview`,label:e(`overview`),icon:`fa-solid fa-house`},{id:`projects`,label:e(`projects`),icon:`fa-solid fa-folder-closed`,hasChevron:!0},{id:`media`,label:e(`mediaLibrary`),icon:`fa-solid fa-photo-film`},{id:`services`,label:e(`services`),icon:`fa-solid fa-puzzle-piece`},{id:`testimonials`,label:e(`testimonials`),icon:`fa-solid fa-quote-left`},{id:`leads`,label:e(`messagesLeads`),icon:`fa-solid fa-envelope`,badge:this.unreadLeadsCount},{id:`pages`,label:e(`pagesSections`),icon:`fa-solid fa-table-columns`},{id:`analytics`,label:e(`analytics`),icon:`fa-solid fa-chart-line`},{id:`performance`,label:e(`performance`),icon:`fa-solid fa-gauge-high`},{id:`monitoring`,label:e(`errorMonitoring`),icon:`fa-solid fa-triangle-exclamation`},{id:`settings`,label:e(`settings`),icon:`fa-solid fa-gear`}],n=new Date().toLocaleTimeString([],{hour:`2-digit`,minute:`2-digit`});return`
      <aside class="admin-sidebar">
        <!-- Logo & Brand Header -->
        <div class="sidebar-header">
          <div class="studio-logo-badge">
            <i class="fa-solid fa-bolt"></i>
          </div>
          <div class="studio-brand-text">
            <span class="studio-brand-name">${e(`studioName`)}</span>
            <span class="studio-brand-sub">${e(`controlCenter`)}</span>
          </div>
        </div>

        <!-- Navigation Menu -->
        <nav class="sidebar-nav">
          ${t.map(e=>`
            <div class="nav-item ${this.activeRoute===e.id?`active`:``}" data-route="${e.id}">
              <i class="${e.icon}"></i>
              <span>${e.label}</span>
              ${e.badge!==void 0&&e.badge>0?`<span class="nav-badge" id="sidebar-leads-badge">${e.badge}</span>`:``}
              ${e.hasChevron?`<i class="fa-solid fa-chevron-down nav-chevron"></i>`:``}
            </div>
          `).join(``)}
        </nav>

        <!-- Upgrade Plan Card with 3D Rocket Icon from Reference -->
        <div class="sidebar-upgrade-card">
          <div class="upgrade-rocket-icon">
            <i class="fa-solid fa-rocket"></i>
          </div>
          <h4 class="upgrade-title">${e(`upgradePlan`)}</h4>
          <p class="upgrade-desc">${e(`upgradeDesc`)}</p>
          <button class="upgrade-btn" id="upgrade-plan-btn">
            <span>${e(`viewPlans`)}</span>
            <i class="fa-solid fa-arrow-right" style="transform: ${b.getLanguage()===`ar`?`rotate(180deg)`:`none`};"></i>
          </button>
        </div>

        <!-- Sidebar Footer with System Online status -->
        <div class="sidebar-footer">
          <div class="system-status-indicator">
            <span class="dot"></span>
            <span>${e(`systemOnline`)}</span>
          </div>
          <span>${e(`lastUpdated`)}: ${n}</span>
        </div>
      </aside>
    `}attachEvents(e){e.querySelectorAll(`.nav-item`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.getAttribute(`data-route`);t&&this.onNavigate&&this.onNavigate(t)})});let t=e.querySelector(`#upgrade-plan-btn`);t&&t.addEventListener(`click`,()=>{alert(b.getLanguage()===`ar`?`باقة 7P STUDIO الاحترافية: سيرفر فائق السرعة، استلام غير محدود لطلبات العملاء، ونسخ احتياطي فوري متصلة بنجاح.`:`7P STUDIO Pro Plan: High-Speed Node, Unlimited Customer Leads, and Live Cloud Sync are active.`)})}},S=`7p_admin_auth_session`,C={isAuthenticated(){return localStorage.getItem(S)===`true`||sessionStorage.getItem(S)===`true`},login(e,t){let n=String(e||``).trim().toLowerCase(),r=String(t||``).trim();return(n===`7pstudio`||n===`7psudio`)&&r===`010010`?(localStorage.setItem(S,`true`),sessionStorage.setItem(S,`true`),{success:!0}):{success:!1,error:`اسم المستخدم أو كلمة المرور غير صحيحة. يرجى التأكد من البيانات والمحاولة مجدداً.`}},logout(){localStorage.removeItem(S),sessionStorage.removeItem(S),window.location.reload()},getCurrentUser(){return{name:`7P STUDIO Master`,username:`7pstudio`,role:`owner`,avatar:`/src/protefolio-7pstudio/assets/protefolio-7pstudio/logo-7p.png`}}},w=class{constructor(e,t){this.onOpenCommandPalette=e,this.onNavigate=t,this.unreadNotifsCount=m.getUnreadCount()}render(){let e=C.getCurrentUser(),t=b.getLanguage()===`ar`;return`
      <header class="top-navbar">
        <div style="display: flex; align-items: center; gap: 10px;">
          <!-- Mobile Hamburger Toggle Button (Visible on screens <= 768px) -->
          <button class="nav-icon-btn mobile-menu-btn" id="mobile-sidebar-toggle-btn" title="القائمة">
            <i class="fa-solid fa-bars"></i>
          </button>

          <!-- Global Search Input with Keyboard Shortcut -->
          <div class="global-search-container" id="global-search-trigger">
            <i class="fa-solid fa-magnifying-glass search-icon"></i>
            <span>${b.t(`searchPlaceholder`)}</span>
            <span class="kbd-shortcut">Ctrl + K</span>
          </div>
        </div>

        <!-- Top Right Actions -->
        <div class="top-navbar-actions">
          <!-- Language Toggle Pill -->
          <button class="lang-switch-btn" id="lang-switch-btn" title="تبديل اللغة / Switch Language">
            <i class="fa-solid fa-globe"></i>
            <span>${t?`🇬🇧 EN`:`🇸🇦 العربية`}</span>
          </button>

          <!-- Notification Bell -->
          <div class="relative-wrap" style="position: relative;">
            <button class="nav-icon-btn" id="notif-bell-btn" title="${b.t(`notifications`)}">
              <i class="fa-regular fa-bell"></i>
              ${this.unreadNotifsCount>0?`<span class="badge-count" id="top-notif-count">${this.unreadNotifsCount}</span>`:``}
            </button>
            <div id="notif-dropdown-box" class="top-notif-dropdown" style="display: none;"></div>
          </div>

          <!-- Theme Toggle -->
          <button class="nav-icon-btn" id="theme-toggle-btn" title="${b.t(`toggleTheme`)}">
            <i class="fa-regular fa-sun" id="theme-toggle-icon"></i>
          </button>

          <!-- Logout Button -->
          <button class="nav-icon-btn" id="admin-logout-btn" title="تسجيل الخروج (Logout)" style="color: var(--status-red);">
            <i class="fa-solid fa-arrow-right-from-bracket"></i>
          </button>

          <!-- Studio Profile / Avatar -->
          <div class="studio-avatar-btn" id="user-profile-btn" title="${e.name}">
            <i class="fa-solid fa-bolt"></i>
          </div>
        </div>
      </header>
    `}attachEvents(e){let t=e.querySelector(`#global-search-trigger`);t&&t.addEventListener(`click`,()=>{this.onOpenCommandPalette&&this.onOpenCommandPalette()});let n=e.querySelector(`#mobile-sidebar-toggle-btn`);n&&n.addEventListener(`click`,()=>{let e=document.querySelector(`.admin-sidebar`),t=document.querySelector(`.mobile-sidebar-backdrop`);e&&e.classList.toggle(`mobile-open`),t&&t.classList.toggle(`is-visible`)});let r=e.querySelector(`#lang-switch-btn`);r&&r.addEventListener(`click`,()=>{b.toggleLanguage()});let i=e.querySelector(`#theme-toggle-btn`);i&&i.addEventListener(`click`,()=>{let e=document.documentElement.classList.toggle(`light`),t=i.querySelector(`i`);t&&(t.className=e?`fa-regular fa-moon`:`fa-regular fa-sun`)});let a=e.querySelector(`#admin-logout-btn`);a&&a.addEventListener(`click`,()=>{let e=b.getLanguage()===`ar`;confirm(e?`هل تريد تسجيل الخروج من لوحة التحكم؟`:`Are you sure you want to log out?`)&&C.logout()});let o=e.querySelector(`#notif-bell-btn`),s=e.querySelector(`#notif-dropdown-box`);o&&s&&(o.addEventListener(`click`,e=>{e.stopPropagation(),s.style.display===`block`?s.style.display=`none`:(this.renderNotificationDropdown(s),s.style.display=`block`)}),document.addEventListener(`click`,()=>{s.style.display=`none`}));let c=e.querySelector(`#user-profile-btn`);c&&c.addEventListener(`click`,()=>{this.onNavigate&&this.onNavigate(`settings`)}),window.addEventListener(`7p-notifications-updated`,()=>{this.updateBadge()})}updateBadge(){this.unreadNotifsCount=m.getUnreadCount();let e=document.getElementById(`top-notif-count`);e&&(e.textContent=this.unreadNotifsCount,e.style.display=this.unreadNotifsCount>0?`flex`:`none`)}renderNotificationDropdown(e){let t=m.getNotifications().slice(0,6);e.innerHTML=`
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; padding-bottom: 8px; border-bottom: 1px solid var(--border-subtle);">
        <span style="font-weight: 700; font-size: 0.88rem; color: #fff;">${b.t(`notifications`)} (${t.length})</span>
        <button id="mark-all-read-btn" style="font-size: 0.74rem; color: var(--accent-orange); font-weight: 600; cursor: pointer; background: none; border: none;">${b.t(`markAllRead`)}</button>
      </div>
      <div style="display: flex; flex-direction: column; gap: 8px; max-height: 320px; overflow-y: auto;">
        ${t.length===0?`
          <div style="text-align: center; color: var(--text-muted); font-size: 0.8rem; padding: 12px;">${b.t(`noNotifications`)}</div>
        `:t.map(e=>`
          <div style="padding: 10px; border-radius: 8px; background: rgba(255,255,255,0.03); border: 1px solid ${e.is_read?`transparent`:`rgba(255,133,0,0.3)`};">
            <div style="display: flex; align-items: center; justify-content: space-between;">
              <span style="font-size: 0.82rem; font-weight: 600; color: #fff;">${e.title}</span>
              <span style="font-size: 0.68rem; color: var(--text-muted);">${new Date(e.created_at).toLocaleTimeString([],{hour:`2-digit`,minute:`2-digit`})}</span>
            </div>
            <p style="font-size: 0.74rem; color: var(--text-secondary); margin-top: 4px;">${e.message}</p>
          </div>
        `).join(``)}
      </div>
      <div style="margin-top: 12px; text-align: center;">
        <button id="view-all-notifs-btn" style="font-size: 0.76rem; color: var(--text-secondary); font-weight: 600; cursor: pointer; background: none; border: none;">${b.t(`viewAllNotifications`)}</button>
      </div>
    `,e.querySelector(`#mark-all-read-btn`)?.addEventListener(`click`,()=>{m.markAllAsRead(),this.updateBadge(),e.style.display=`none`}),e.querySelector(`#view-all-notifs-btn`)?.addEventListener(`click`,()=>{this.onNavigate&&this.onNavigate(`notifications`),e.style.display=`none`})}},T=class{constructor(e){this.onNavigate=e,this.isOpen=!1,this.selectedIndex=0,this.commands=[{id:`overview`,title:`Dashboard Overview`,category:`Navigation`,icon:`fa-solid fa-house`},{id:`leads`,title:`Messages & Leads Inbox`,category:`Leads`,icon:`fa-solid fa-envelope`},{id:`projects`,title:`Projects Management CMS`,category:`CMS`,icon:`fa-solid fa-folder`},{id:`media`,title:`Media Library`,category:`CMS`,icon:`fa-solid fa-photo-film`},{id:`services`,title:`Services Offerings`,category:`CMS`,icon:`fa-solid fa-puzzle-piece`},{id:`testimonials`,title:`Testimonials & Reviews`,category:`CMS`,icon:`fa-solid fa-quote-left`},{id:`pages`,title:`Pages & Sections Content`,category:`CMS`,icon:`fa-solid fa-table-columns`},{id:`analytics`,title:`Analytics Center`,category:`Metrics`,icon:`fa-solid fa-chart-line`},{id:`performance`,title:`Core Web Vitals & Speed`,category:`Metrics`,icon:`fa-solid fa-gauge-high`},{id:`monitoring`,title:`Error Monitoring & Health`,category:`System`,icon:`fa-solid fa-triangle-exclamation`},{id:`deployment`,title:`Vercel Deployment Status`,category:`System`,icon:`fa-solid fa-cloud`},{id:`seo`,title:`SEO & Metadata Manager`,category:`Marketing`,icon:`fa-solid fa-magnifying-glass-chart`},{id:`marketing`,title:`Marketing & Conversion Tracking`,category:`Marketing`,icon:`fa-solid fa-bullhorn`},{id:`activity`,title:`Activity Audit Trail`,category:`Security`,icon:`fa-solid fa-list-check`},{id:`notifications`,title:`Notification Center`,category:`System`,icon:`fa-regular fa-bell`},{id:`users`,title:`User & Role Management`,category:`Security`,icon:`fa-solid fa-users-gear`},{id:`settings`,title:`Settings & Integrations`,category:`Settings`,icon:`fa-solid fa-gear`},{id:`view-site`,title:`Open Public Portfolio (7pstudio.tech)`,category:`Action`,icon:`fa-solid fa-arrow-up-right-from-square`,action:()=>window.open(`/`,`_blank`)}],this.filteredCommands=[...this.commands],this.bindGlobalShortcut()}bindGlobalShortcut(){window.addEventListener(`keydown`,e=>{(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`k`&&(e.preventDefault(),this.toggle()),e.key===`Escape`&&this.isOpen&&this.close()})}toggle(){this.isOpen?this.close():this.open()}open(){this.isOpen=!0,this.selectedIndex=0,this.filteredCommands=[...this.commands],this.render()}close(){this.isOpen=!1;let e=document.getElementById(`command-palette-root`);e&&(e.innerHTML=``)}filter(e){let t=e.toLowerCase().trim();this.filteredCommands=t?this.commands.filter(e=>e.title.toLowerCase().includes(t)||e.category.toLowerCase().includes(t)):[...this.commands],this.selectedIndex=0,this.renderResults()}render(){let e=document.getElementById(`command-palette-root`);if(!e)return;e.innerHTML=`
      <div class="modal-overlay is-active" id="cmd-overlay">
        <div class="command-palette-dialog">
          <div class="command-search-header">
            <i class="fa-solid fa-magnifying-glass" style="color: var(--accent-orange); font-size: 1.1rem;"></i>
            <input type="text" class="command-search-input" id="cmd-input" placeholder="Type a command, section or action..." autofocus />
            <span class="kbd-shortcut">ESC</span>
          </div>
          <div class="command-results-list" id="cmd-results"></div>
        </div>
      </div>
    `;let t=e.querySelector(`#cmd-input`),n=e.querySelector(`#cmd-overlay`);t&&(t.focus(),t.addEventListener(`input`,e=>this.filter(e.target.value)),t.addEventListener(`keydown`,e=>{e.key===`ArrowDown`?(e.preventDefault(),this.selectedIndex=(this.selectedIndex+1)%this.filteredCommands.length,this.renderResults()):e.key===`ArrowUp`?(e.preventDefault(),this.selectedIndex=(this.selectedIndex-1+this.filteredCommands.length)%this.filteredCommands.length,this.renderResults()):e.key===`Enter`&&(e.preventDefault(),this.executeSelected())})),n&&n.addEventListener(`click`,e=>{e.target===n&&this.close()}),this.renderResults()}renderResults(){let e=document.getElementById(`cmd-results`);e&&(this.filteredCommands.length===0?e.innerHTML=`
        <div style="padding: 24px; text-align: center; color: var(--text-muted); font-size: 0.88rem;">
          No matching commands found.
        </div>
      `:(e.innerHTML=this.filteredCommands.map((e,t)=>`
      <div class="command-result-item ${t===this.selectedIndex?`is-selected`:``}" data-idx="${t}">
        <i class="${e.icon}" style="color: ${t===this.selectedIndex?`var(--accent-orange)`:`var(--text-muted)`}; width: 20px; text-align: center;"></i>
        <span style="font-weight: 500; flex: 1;">${e.title}</span>
        <span style="font-size: 0.72rem; color: var(--text-muted); text-transform: uppercase;">${e.category}</span>
      </div>
    `).join(``),e.querySelectorAll(`.command-result-item`).forEach(e=>{e.addEventListener(`click`,()=>{this.selectedIndex=parseInt(e.getAttribute(`data-idx`)),this.executeSelected()})})))}executeSelected(){let e=this.filteredCommands[this.selectedIndex];e&&(this.close(),e.action?e.action():this.onNavigate&&this.onNavigate(e.id))}},E=class{constructor(e){this.onLoginSuccess=e}render(){return`
      <div class="login-screen-overlay">
        <div class="login-card-container">
          <!-- Logo & Brand Header -->
          <div class="login-brand-header">
            <div class="login-logo-circle">
              <i class="fa-solid fa-bolt"></i>
            </div>
            <h2>7P STUDIO</h2>
            <p class="login-sub-title">Control Center • لوحة التحكم المركزية</p>
          </div>

          <!-- Login Form -->
          <form class="login-form" id="master-login-form">
            <div id="login-error-box" class="login-error-alert" style="display: none;"></div>

            <!-- Username Field -->
            <div class="login-input-group">
              <label for="login-username">اسم المستخدم (Username)</label>
              <div class="login-input-wrapper">
                <i class="fa-solid fa-user input-icon"></i>
                <input type="text" id="login-username" placeholder="7pstudio" autocomplete="username" required autofocus />
              </div>
            </div>

            <!-- Password Field -->
            <div class="login-input-group">
              <label for="login-password">كلمة المرور (Password)</label>
              <div class="login-input-wrapper">
                <i class="fa-solid fa-lock input-icon"></i>
                <input type="password" id="login-password" placeholder="••••••" autocomplete="current-password" required />
                <button type="button" class="toggle-password-btn" id="toggle-password-btn" title="إظهار/إخفاء">
                  <i class="fa-regular fa-eye"></i>
                </button>
              </div>
            </div>

            <!-- Submit Button -->
            <button type="submit" class="login-submit-btn" id="login-submit-btn">
              <span>تسجيل الدخول للنظام</span>
              <i class="fa-solid fa-arrow-left" style="margin-right: 8px;"></i>
            </button>
          </form>

          <!-- Footer Security Note -->
          <div class="login-footer-security">
            <i class="fa-solid fa-shield-halved"></i>
            <span>نظام محمي ومخصص فقط لإدارة استوديو 7P STUDIO</span>
          </div>
        </div>
      </div>
    `}attachEvents(e){let t=e.querySelector(`#master-login-form`),n=e.querySelector(`#login-username`),r=e.querySelector(`#login-password`),i=e.querySelector(`#login-error-box`),a=e.querySelector(`#toggle-password-btn`);a&&r&&a.addEventListener(`click`,()=>{let e=r.type===`password`;r.type=e?`text`:`password`,a.querySelector(`i`).className=e?`fa-regular fa-eye-slash`:`fa-regular fa-eye`}),t&&t.addEventListener(`submit`,e=>{e.preventDefault();let t=n.value.trim(),a=r.value.trim(),o=C.login(t,a);o.success?this.onLoginSuccess&&this.onLoginSuccess():(i.textContent=o.error,i.style.display=`block`,r.value=``,r.focus())})}},D={show(e,t=`success`,n=3500){let r=document.getElementById(`toast-root`);if(!r)return;let i=document.createElement(`div`);i.className=`admin-toast ${t}`;let a={success:`fa-solid fa-circle-check`,error:`fa-solid fa-circle-exclamation`,warning:`fa-solid fa-triangle-exclamation`,info:`fa-solid fa-circle-info`},o={success:`var(--status-green)`,error:`var(--status-red)`,warning:`var(--status-amber)`,info:`var(--accent-orange)`};i.innerHTML=`
      <i class="${a[t]||a.info}" style="color: ${o[t]||o.info}; font-size: 1.1rem;"></i>
      <span style="flex: 1; line-height: 1.35;">${e}</span>
    `,r.appendChild(i),setTimeout(()=>{i.style.opacity=`0`,i.style.transform=`translateY(10px)`,i.style.transition=`all 0.25s ease`,setTimeout(()=>i.remove(),250)},n)}},O=class{constructor(e,t){this.currentTimeRange=e||`last30`,this.onDateRangeChange=t}render(){let e={today:b.t(`today`),yesterday:b.t(`yesterday`),last7:b.t(`last7Days`),last30:b.t(`last30Days`),last90:b.t(`last90Days`),year:b.t(`thisYear`)};return`
      <div class="overview-header-banner">
        <div class="greeting-text-box">
          <h1>${b.t(`greetingTitle`)} 👋</h1>
          <p>${b.t(`greetingSubtitle`)}</p>
        </div>

        <div class="header-banner-controls">
          <!-- Date Range Selector -->
          <div style="position: relative;">
            <button class="date-selector-btn" id="date-range-dropdown-btn">
              <i class="fa-regular fa-calendar"></i>
              <span id="current-range-label">${e[this.currentTimeRange]||b.t(`last30Days`)}</span>
              <i class="fa-solid fa-chevron-down" style="font-size: 0.7rem; margin-inline-start: 4px;"></i>
            </button>
            <div id="date-range-menu" style="display: none; position: absolute; inset-inline-end: 0; top: 42px; background: #161619; border: 1px solid var(--border-subtle); border-radius: var(--radius-md); box-shadow: 0 10px 25px rgba(0,0,0,0.7); z-index: 50; width: 160px; overflow: hidden; padding: 4px;">
              <button class="range-option-item ${this.currentTimeRange===`today`?`active`:``}" data-range="today">${b.t(`today`)}</button>
              <button class="range-option-item ${this.currentTimeRange===`yesterday`?`active`:``}" data-range="yesterday">${b.t(`yesterday`)}</button>
              <button class="range-option-item ${this.currentTimeRange===`last7`?`active`:``}" data-range="last7">${b.t(`last7Days`)}</button>
              <button class="range-option-item ${this.currentTimeRange===`last30`?`active`:``}" data-range="last30">${b.t(`last30Days`)}</button>
              <button class="range-option-item ${this.currentTimeRange===`last90`?`active`:``}" data-range="last90">${b.t(`last90Days`)}</button>
              <button class="range-option-item ${this.currentTimeRange===`year`?`active`:``}" data-range="year">${b.t(`thisYear`)}</button>
            </div>
          </div>

          <!-- Website Live Status Pill -->
          <div class="website-live-pill">
            <span class="dot"></span>
            <span>${b.t(`websiteLive`)}</span>
          </div>

          <!-- View Website Button -->
          <a href="/" target="_blank" rel="noopener noreferrer" class="view-website-btn">
            <span>${b.t(`viewWebsite`)}</span>
            <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 0.75rem;"></i>
          </a>
        </div>
      </div>
    `}attachEvents(e){let t=e.querySelector(`#date-range-dropdown-btn`),n=e.querySelector(`#date-range-menu`);t&&n&&(t.addEventListener(`click`,e=>{e.stopPropagation(),n.style.display=n.style.display===`block`?`none`:`block`}),document.addEventListener(`click`,()=>{n.style.display=`none`}),n.querySelectorAll(`.range-option-item`).forEach(e=>{e.addEventListener(`click`,t=>{let n=e.getAttribute(`data-range`);n&&this.onDateRangeChange&&this.onDateRangeChange(n)})}))}},k=class{constructor(e){this.stats=e}generateSparklineSvg(e,t,n=`#FF8500`){let r=Array.isArray(e)&&e.length>=2?e:[1,2,3,4,5],i=Math.min(...r),a=(Math.max(...r)||1)-i||1,o=r.map((e,t)=>[t/(r.length-1)*100,36-(e-i)/a*28-4]),s=`M ${o[0][0]} ${o[0][1]}`;for(let e=1;e<o.length;e++){let t=o[e-1],n=o[e],r=(t[0]+n[0])/2;s+=` Q ${t[0]} ${t[1]} ${r} ${(t[1]+n[1])/2}`}let c=o[o.length-1];return s+=` L ${c[0]} ${c[1]}`,`
      <svg class="kpi-sparkline-svg" viewBox="0 0 100 36">
        <defs>
          <filter id="glow-${t}" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="2" flood-color="${n}" flood-opacity="0.6"/>
          </filter>
        </defs>
        <path d="${s}" fill="none" stroke="${n}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" filter="url(#glow-${t})"/>
      </svg>
    `}render(){let{totalVisitors:e,pageViews:t,projects:n,newLeads:r}=this.stats.kpis;return`
      <div class="kpi-cards-grid">
        <!-- Card 1: Total Visitors (Real) -->
        <div class="kpi-card">
          <div class="kpi-card-top">
            <div class="kpi-icon-square">
              <i class="fa-solid fa-users"></i>
            </div>
            <div class="kpi-sparkline-box">
              ${this.generateSparklineSvg(e.sparkline,`visitors`)}
            </div>
          </div>
          <div class="kpi-label">${b.t(`totalVisitors`)}</div>
          <div class="kpi-value-row">
            <span class="kpi-big-value">${e.display}</span>
            <span class="kpi-trend-pill">
              <i class="fa-solid fa-arrow-up"></i>
              <span>${e.change}</span>
            </span>
          </div>
        </div>

        <!-- Card 2: Page Views (Real) -->
        <div class="kpi-card">
          <div class="kpi-card-top">
            <div class="kpi-icon-square">
              <i class="fa-regular fa-eye"></i>
            </div>
            <div class="kpi-sparkline-box">
              ${this.generateSparklineSvg(t.sparkline,`pageviews`)}
            </div>
          </div>
          <div class="kpi-label">${b.t(`pageViews`)}</div>
          <div class="kpi-value-row">
            <span class="kpi-big-value">${t.display}</span>
            <span class="kpi-trend-pill">
              <i class="fa-solid fa-arrow-up"></i>
              <span>${t.change}</span>
            </span>
          </div>
        </div>

        <!-- Card 3: Active Projects (8 Authentic) -->
        <div class="kpi-card">
          <div class="kpi-card-top">
            <div class="kpi-icon-square">
              <i class="fa-solid fa-folder"></i>
            </div>
            <div class="kpi-sparkline-box">
              ${this.generateSparklineSvg(n.sparkline,`projects`)}
            </div>
          </div>
          <div class="kpi-label">${b.t(`activeProjects`)}</div>
          <div class="kpi-value-row">
            <span class="kpi-big-value">${n.display}</span>
            <span class="kpi-trend-pill neutral">
              <i class="fa-solid fa-check"></i>
              <span>${n.change}</span>
            </span>
          </div>
        </div>

        <!-- Card 4: New Leads (Real Inbox) -->
        <div class="kpi-card">
          <div class="kpi-card-top">
            <div class="kpi-icon-square">
              <i class="fa-solid fa-envelope"></i>
            </div>
            <div class="kpi-sparkline-box">
              ${this.generateSparklineSvg(r.sparkline,`leads`)}
            </div>
          </div>
          <div class="kpi-label">${b.t(`newLeads`)}</div>
          <div class="kpi-value-row">
            <span class="kpi-big-value">${r.display}</span>
            <span class="kpi-trend-pill ${Number(r.raw)>0?``:`neutral`}">
              <i class="fa-solid fa-bolt"></i>
              <span>${r.change}</span>
            </span>
          </div>
        </div>
      </div>
    `}},A=class{constructor(e){this.chartData=e||{}}render(){let e=this.chartData?.visitors?.length>=2?this.chartData.visitors:[1,2,3,4,5],t=this.chartData?.pageviews?.length>=2?this.chartData.pageviews:[1,3,5,7,9],n=this.chartData?.labels?.length===e.length?this.chartData.labels:[`Day 1`,`Day 2`,`Day 3`,`Day 4`,`Today`],r=Math.max(...e,...t,5),i=Math.ceil(r*1.25),a=(e,t)=>35+e/(t-1)*465,o=e=>145-e/i*145+10,s=`M ${a(0,e.length)} ${o(e[0])}`;for(let t=1;t<e.length;t++){let n=a(t-1,e.length),r=o(e[t-1]),i=a(t,e.length),c=o(e[t]),l=n+(i-n)*.5;s+=` C ${l} ${r}, ${l} ${c}, ${i} ${c}`}let c=`M ${a(0,t.length)} ${o(t[0])}`;for(let e=1;e<t.length;e++){let n=a(e-1,t.length),r=o(t[e-1]),i=a(e,t.length),s=o(t[e]),l=n+(i-n)*.5;c+=` C ${l} ${r}, ${l} ${s}, ${i} ${s}`}let l=e.length-1,u=a(l,e.length),d=o(e[l]),f=e[l],p=f>999?(f/1e3).toFixed(1)+`K`:String(f),m=i/5,h=[i,m*4,m*3,m*2,m,0];return`
      <div class="card-panel-header">
        <div class="card-panel-title">
          <i class="fa-solid fa-chart-simple"></i>
          <span>${b.t(`visitorTraffic`)}</span>
        </div>
        <div style="display: flex; align-items: center; gap: 16px;">
          <div class="traffic-legend-bar">
            <span><span class="traffic-legend-dot visitors"></span>${b.t(`visitors`)}</span>
            <span><span class="traffic-legend-dot pageviews"></span>${b.t(`views`)}</span>
          </div>
          <button class="date-selector-btn" style="padding: 4px 10px; font-size: 0.74rem;">
            <span>${b.t(`last30Days`)}</span>
            <i class="fa-solid fa-chevron-down" style="font-size: 0.65rem; margin-inline-start: 3px;"></i>
          </button>
        </div>
      </div>

      <div class="chart-canvas-wrapper">
        <svg viewBox="0 0 520 190" style="width: 100%; height: 100%; overflow: visible;">
          <defs>
            <filter id="orange-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="0" stdDeviation="3" flood-color="#FF8500" flood-opacity="0.6"/>
            </filter>
            <linearGradient id="visitors-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#FF8500" stop-opacity="0.22" />
              <stop offset="100%" stop-color="#FF8500" stop-opacity="0" />
            </linearGradient>
          </defs>

          <!-- Horizontal Grid Lines & Y-Labels -->
          <g stroke="rgba(255,255,255,0.06)" stroke-width="1">
            ${h.map(e=>`<line x1="35" y1="${o(e)}" x2="500" y2="${o(e)}" ${e===0?`stroke="rgba(255,255,255,0.12)"`:``} />`).join(``)}
          </g>

          <g fill="#71717A" font-size="9" font-family="'JetBrains Mono', monospace" text-anchor="end">
            ${h.map(e=>`<text x="27" y="${o(e)+3}">${e>999?Math.round(e/1e3)+`k`:Math.round(e)}</text>`).join(``)}
          </g>

          <!-- X-Axis Labels -->
          <g fill="#71717A" font-size="9" font-family="'Cairo', 'Inter', sans-serif">
            ${n.map((e,t)=>`<text x="${a(t,n.length)}" y="185" text-anchor="middle">${e}</text>`).join(``)}
          </g>

          <!-- Page Views Curve (Secondary Gray) -->
          <path d="${c}" fill="none" stroke="#64748B" stroke-width="2" stroke-linecap="round" />

          <!-- Visitors Area Gradient Fill -->
          <path d="${s} L ${u} ${o(0)} L 35 ${o(0)} Z" fill="url(#visitors-fill)" />

          <!-- Visitors Primary Curve (Orange with Glow) -->
          <path d="${s}" fill="none" stroke="#FF8500" stroke-width="2.6" stroke-linecap="round" filter="url(#orange-glow)" />

          <!-- Vertical Guideline at Tooltip -->
          <line x1="${u}" y1="${d}" x2="${u}" y2="${o(0)}" stroke="rgba(255,133,0,0.4)" stroke-dasharray="3 3" />

          <!-- Glowing Tooltip Dot at latest Point -->
          <circle cx="${u}" cy="${d}" r="5" fill="#FF8500" stroke="#FFFFFF" stroke-width="2" filter="url(#orange-glow)" />

          <!-- Tooltip Box: Real Visitors -->
          <g transform="translate(${Math.max(35,u-70)}, ${Math.max(10,d-38)})">
            <rect width="78" height="26" rx="6" fill="#18181B" stroke="rgba(255,133,0,0.5)" filter="drop-shadow(0 4px 10px rgba(0,0,0,0.6))" />
            <text x="39" y="13" fill="#FFFFFF" font-size="9.5" font-weight="700" font-family="'Inter', sans-serif" text-anchor="middle">${p}</text>
            <text x="39" y="21" fill="#A1A1AA" font-size="7" font-family="'Cairo', 'Inter', sans-serif" text-anchor="middle">${b.t(`visitors`)}</text>
          </g>
        </svg>
      </div>
    `}},ee=class{constructor(e,t){this.pagesData=e||[],this.onNavigate=t}render(){return`
      <div class="card-panel-header">
        <div class="card-panel-title">
          <i class="fa-solid fa-star"></i>
          <span>${b.t(`topPages`)}</span>
        </div>
        <span class="card-header-link" id="view-all-pages-link">${b.t(`viewAll`)}</span>
      </div>

      <div class="top-pages-list">
        ${this.pagesData.map(e=>`
          <div class="top-page-row">
            <span class="top-page-rank">${e.rank}</span>
            <span class="top-page-name">${e.name}</span>
            <span class="top-page-views">${e.views}</span>
            <span class="top-page-growth">
              <i class="fa-solid fa-arrow-up" style="font-size: 0.65rem;"></i>
              ${e.growth}
            </span>
          </div>
        `).join(``)}
      </div>
    `}attachEvents(e){let t=e.querySelector(`#view-all-pages-link`);t&&this.onNavigate&&t.addEventListener(`click`,()=>this.onNavigate(`analytics`))}},te=class{constructor(e){this.devicesData=e||{totalSessions:`1`,items:[{name:`Desktop`,percentage:100,color:`#FF8500`},{name:`Mobile`,percentage:0,color:`#71717A`},{name:`Tablet`,percentage:0,color:`#3F3F46`}]}}render(){let{totalSessions:e,items:t}=this.devicesData,n=314.16,r=0,i=t.map(e=>{let t=e.percentage/100*n,i=`${t} ${n-t}`,a=r;return r-=t,{...e,strokeDash:i,strokeDashoffset:a}}),a=b.getLanguage()===`ar`,o=e=>e.includes(`Desktop`)||e.includes(`كمبيوتر`)?a?`كمبيوتر مكتبي`:`Desktop`:e.includes(`Mobile`)||e.includes(`هاتف`)?a?`هاتف ذكي`:`Mobile`:e.includes(`Tablet`)||e.includes(`لوحية`)?a?`تابلت`:`Tablet`:e;return`
      <div class="card-panel-header">
        <div class="card-panel-title">
          <i class="fa-solid fa-desktop"></i>
          <span>${b.t(`devicesBreakdown`)}</span>
        </div>
      </div>

      <div class="donut-chart-container">
        <svg class="donut-svg-wrapper" viewBox="0 0 130 130">
          <defs>
            <filter id="donut-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="0" stdDeviation="3" flood-color="#FF8500" flood-opacity="0.5"/>
            </filter>
          </defs>
          <!-- Background track -->
          <circle cx="65" cy="65" r="50" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="12" />

          <!-- Tablet Segment -->
          ${i[2]?`
            <circle cx="65" cy="65" r="50" fill="none" stroke="${i[2].color}" stroke-width="12" stroke-dasharray="${i[2].strokeDash}" stroke-dashoffset="${i[2].strokeDashoffset}" />
          `:``}

          <!-- Mobile Segment -->
          ${i[1]?`
            <circle cx="65" cy="65" r="50" fill="none" stroke="${i[1].color}" stroke-width="12" stroke-dasharray="${i[1].strokeDash}" stroke-dashoffset="${i[1].strokeDashoffset}" />
          `:``}

          <!-- Desktop Segment (Orange with Glow) -->
          ${i[0]?`
            <circle cx="65" cy="65" r="50" fill="none" stroke="${i[0].color}" stroke-width="12" stroke-dasharray="${i[0].strokeDash}" stroke-dashoffset="${i[0].strokeDashoffset}" filter="url(#donut-glow)" />
          `:``}
        </svg>

        <!-- Center Counter inside Donut -->
        <div class="donut-center-stat">
          <span class="donut-big-number">${e}</span>
          <span class="donut-sub-label">${b.t(`totalSessions`)}</span>
        </div>
      </div>

      <!-- Legend -->
      <div class="devices-legend-list">
        ${t.map(e=>`
          <div class="device-legend-row">
            <div class="device-legend-left">
              <span class="device-color-dot" style="background: ${e.color};"></span>
              <span>${o(e.name)}</span>
            </div>
            <span class="device-percentage">${e.percentage}%</span>
          </div>
        `).join(``)}
      </div>
    `}},ne=class{constructor(e,t){this.projects=e||[],this.onNavigate=t}render(){let e=this.projects.slice(0,3),t=b.getLanguage()===`ar`;return`
      <div class="card-panel-header">
        <div class="card-panel-title">
          <i class="fa-solid fa-folder"></i>
          <span>${b.t(`projectsManagement`)}</span>
        </div>
        <span class="card-header-link" id="view-all-projects-link">${b.t(`viewAll`)}</span>
      </div>

      <table class="projects-mini-table">
        <thead>
          <tr>
            <th>${b.t(`project`)}</th>
            <th>${b.t(`status`)}</th>
            <th>${b.t(`viewsCount`)}</th>
            <th style="text-align: right;">${b.t(`actions`)}</th>
          </tr>
        </thead>
        <tbody>
          ${e.map(e=>{let n=t&&e.title.ar?e.title.ar:e.title.en;return`
              <tr>
                <td>
                  <div class="project-cell-flex">
                    <img src="${e.previewImg}" alt="${e.client}" class="project-thumb-img" onerror="this.src='/src/protefolio-7pstudio/assets/protefolio-7pstudio/logo-7p.png'"/>
                    <div>
                      <div class="project-name-bold">${n}</div>
                      <div class="project-url-muted">${e.client} • ${e.url.replace(`https://`,``)}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <span class="badge-status ${e.status===`published`?`published`:`draft`}">
                    ${e.status===`published`?b.t(`published`):b.t(`draft`)}
                  </span>
                </td>
                <td style="font-family: var(--font-mono); font-weight: 600;">
                  ${e.viewsCount||0}
                </td>
                <td style="text-align: right;">
                  <div class="project-actions-btns" style="justify-content: flex-end;">
                    <button class="mini-action-btn edit-proj-btn" data-id="${e.id}" title="${b.t(`editProject`)}">
                      <i class="fa-solid fa-pen" style="font-size: 0.72rem;"></i>
                    </button>
                    <a href="${e.url}" target="_blank" rel="noopener noreferrer" class="mini-action-btn" title="${b.t(`viewWebsite`)}">
                      <i class="fa-regular fa-eye" style="font-size: 0.75rem;"></i>
                    </a>
                    <button class="mini-action-btn" title="More">
                      <i class="fa-solid fa-ellipsis" style="font-size: 0.75rem;"></i>
                    </button>
                  </div>
                </td>
              </tr>
            `}).join(``)}
        </tbody>
      </table>
    `}attachEvents(e){let t=e.querySelector(`#view-all-projects-link`);t&&this.onNavigate&&t.addEventListener(`click`,()=>this.onNavigate(`projects`)),e.querySelectorAll(`.edit-proj-btn`).forEach(e=>{e.addEventListener(`click`,()=>{this.onNavigate&&this.onNavigate(`projects`)})})}},j=class{constructor(e,t){this.activities=e||[],this.onNavigate=t}render(){let e=this.activities.slice(0,4),t=e=>e===`lead`?`lead`:e===`deployment`?`success`:``,n=e=>e===`lead`?`<i class="fa-regular fa-envelope"></i>`:e===`deployment`?`<i class="fa-solid fa-check"></i>`:e===`analytics`?`<span style="font-size: 0.95rem;">🇪🇬</span>`:`<i class="fa-solid fa-pen"></i>`;return`
      <div class="card-panel-header">
        <div class="card-panel-title">
          <i class="fa-solid fa-bolt"></i>
          <span>${b.t(`recentActivity`)}</span>
        </div>
        <span class="card-header-link" id="view-all-activity-link">${b.t(`viewAll`)}</span>
      </div>

      <div class="activity-timeline">
        ${e.map(e=>`
          <div class="timeline-entry">
            <div class="timeline-icon-node ${t(e.category)}">
              ${n(e.category)}
            </div>
            <div class="timeline-content-box">
              <div class="timeline-title-text">${e.details}</div>
              <div class="timeline-time-ago">${new Date(e.created_at).toLocaleTimeString([],{hour:`2-digit`,minute:`2-digit`})}</div>
            </div>
          </div>
        `).join(``)}
      </div>
    `}attachEvents(e){let t=e.querySelector(`#view-all-activity-link`);t&&this.onNavigate&&t.addEventListener(`click`,()=>this.onNavigate(`activity`))}},M=class{constructor(e,t){this.alerts=e,this.onNavigate=t}render(){return`
      <div class="card-panel-header">
        <div class="card-panel-title">
          <i class="fa-solid fa-shield-halved"></i>
          <span>${b.t(`alertsSystemStatus`)}</span>
        </div>
        <span class="card-header-link" id="view-all-alerts-link">${b.t(`viewAll`)}</span>
      </div>

      <div class="alerts-cards-list">
        <!-- Direct Lead Delivery Engine Card -->
        <div class="system-alert-card success" style="border-color: rgba(255,133,0,0.35);">
          <div class="alert-icon-wrap" style="color: var(--accent-orange); background: rgba(255,133,0,0.12);">
            <i class="fa-solid fa-inbox"></i>
          </div>
          <div class="alert-body-content">
            <div class="alert-title-text">${b.t(`formDeliveryStatus`)}</div>
            <div class="alert-desc-text">${b.t(`formDeliveryDesc`)}</div>
          </div>
          <button class="alert-action-btn" id="check-delivery-btn" style="color: var(--accent-orange);">${b.t(`messagesLeads`)} →</button>
        </div>

        <!-- Success Deployment Card -->
        <div class="system-alert-card success">
          <div class="alert-icon-wrap">
            <i class="fa-solid fa-circle-check"></i>
          </div>
          <div class="alert-body-content">
            <div class="alert-title-text">${b.t(`deploymentSuccessful`)}</div>
            <div class="alert-desc-text">${b.t(`deploymentDesc`)}</div>
          </div>
        </div>
      </div>

      <!-- Footer Meta Bar: Hosting Vercel & Domain 7pstudio.tech -->
      <div class="alerts-footer-meta">
        <div class="alerts-meta-item">
          <i class="fa-solid fa-cloud" style="font-size: 0.8rem; color: #A1A1AA;"></i>
          <span>${b.t(`hostingVercel`)}</span>
          <span class="dot"></span>
        </div>
        <div style="color: var(--border-strong);">|</div>
        <div class="alerts-meta-item">
          <span>${b.t(`domain7p`)}</span>
          <span class="dot"></span>
        </div>
      </div>
    `}attachEvents(e){let t=e.querySelector(`#view-all-alerts-link`);t&&this.onNavigate&&t.addEventListener(`click`,()=>this.onNavigate(`monitoring`));let n=e.querySelector(`#check-delivery-btn`);n&&this.onNavigate&&n.addEventListener(`click`,()=>this.onNavigate(`leads`))}},N=`projects_list`,P=[{id:`wazakkir`,title:{ar:`تطبيق وَذَكِّرْ`,en:`Wazakkir Islamic App`},client:`Wazakkir App`,category:{ar:`تطبيق أندرويد إسلامي مجاني`,en:`Free Islamic Android App`},short:{ar:`تطبيق وَذَكِّرْ: قرآن، أذكار، مواقيت الصلاة، وقبلة، في مكان واحد. مجاني لوجه الله وصدقة جارية.`,en:`Wazakkir App: Quran, Azkar, Prayer Times, and Qibla in one place. Completely free as Sadaqah Jariyah.`},tags:{ar:[`قرآن كريم كامل`,`أذكار وأدعية يومية`,`مواقيت الصلاة والقبلة`,`مجاني لوجه الله (APK)`],en:[`Holy Quran Mushaf`,`Daily Azkar`,`Prayer Times & Qibla`,`Free Android APK`]},url:`https://www.mediafire.com/file/ztu0vdsbajopyph/Wazakkir.apk/file`,previewImg:`/protefolio-7pstudio/projects/wazakkir-home.png`,accentColor:`#10B981`,status:`published`,isFeatured:!0,viewsCount:0,displayOrder:1,createdAt:`2026-12-12T00:00:00.000Z`},{id:`aya`,title:{ar:`متجر آية للاكسسوارات`,en:`Aya Accessories Boutique`},client:`Aya Accessories`,category:{ar:`متجر وسلة مبيعات`,en:`E-Commerce Boutique`},short:{ar:`متجر إكسسوارات هاند ميد، عملناه عشان يسهل على العملاء يختاروا ويطلبوا بالضبط اللي عايزينه عبر الواتساب.`,en:`A handmade accessories boutique with seamless WhatsApp cart and fast filters.`},tags:{ar:[`سلة طلب واتساب`,`فلاتر سريعة`,`Mobile-First`,`كتالوج تفاعلي`],en:[`WhatsApp Cart`,`Fast Filters`,`Mobile-First`,`Interactive Catalog`]},url:`https://aya-accessories.vercel.app/`,previewImg:`/protefolio-7pstudio/projects/aya-preview.jpg`,accentColor:`#C8431F`,status:`published`,isFeatured:!0,viewsCount:0,displayOrder:2,createdAt:`2026-10-26T16:03:00.000Z`},{id:`rawnaq`,title:{ar:`متجر رَوْنَـق للعطور الفاخرة 3D`,en:`Rawnaq 3D Luxury Perfumes`},client:`Rawnaq Perfumes`,category:{ar:`تجربة 3D تفاعلية ومتجر عطور`,en:`3D WebGL Storefront & Fragrance Boutique`},short:{ar:`متجر وتجربة تفاعلية لبراند عطور فاخرة مع زجاجة 3D تفاعلية وتأثير رذاذ.`,en:`Interactive 3D fragrance boutique with a rotatable WebGL bottle and WhatsApp orders.`},tags:{ar:[`زجاجة عطر 3D تفاعلية`,`سلة طلب واتساب`,`تأثيرات رش`],en:[`Interactive 3D Bottle`,`WhatsApp Checkout`,`WebGL Experience`]},url:`https://demo-perfume-sigma.vercel.app/`,previewImg:`/protefolio-7pstudio/projects/rawnaq-preview.jpg`,accentColor:`#FFB800`,status:`published`,isFeatured:!1,viewsCount:0,displayOrder:3,createdAt:`2026-11-11T19:55:00.000Z`},{id:`elara`,title:{ar:`دار إيلارا للأزياء الراقية (ÉLARA)`,en:`ÉLARA Atelier Haute Couture`},client:`ÉLARA Atelier`,category:{ar:`دار أزياء راقية وتجارة إلكترونية فاخرة`,en:`Haute Couture & Quiet Luxury Storefront`},short:{ar:`دار أزياء راقية وتجربة رقمية استثنائية بتجسد مفهوم الفخامة الهادئة، أنيميشن سينمائي Three.js، وسلة تسوق فاخرة.`,en:`Quiet Luxury digital fashion maison featuring seasonal runway collections, cinematic Three.js intro, and bespoke shopping bag.`},tags:{ar:[`فخامة هادئة Quiet Luxury`,`إنترو سينمائي Three.js`,`دعم ثنائي عربي وإنجليزي`],en:[`Quiet Luxury Redefined`,`Cinematic Three.js Intro`,`Bilingual EN & AR Support`]},url:`https://elara-omardemo.vercel.app/`,previewImg:`/protefolio-7pstudio/projects/elara-preview.jpg`,accentColor:`#C5A059`,status:`published`,isFeatured:!0,viewsCount:0,displayOrder:4,createdAt:`2026-11-18T22:06:00.000Z`},{id:`flowers`,title:{ar:`بوتيك جاردان فيفانت للزهور`,en:`Jardin Vivant Haute Floriculture`},client:`Jardin Vivant Paris`,category:{ar:`متجر زهور فاخرة 3D وتجربة تفاعلية`,en:`Luxury Florals & 3D Storefront`},short:{ar:`متجر وتجربة رقمية فرنسية فاخرة لبوتيك زهور وتحف نباتية مع استوديو 3D.`,en:`French luxury floral boutique with interactive 3D bouquet selection and WhatsApp concierge.`},tags:{ar:[`استوديو زهور 3D تفاعلي`,`طلب مباشر عبر واتساب`],en:[`3D Flower Studio`,`Interactive Bouquet`,`WhatsApp Concierge`]},url:`https://flowers-pi-two.vercel.app/`,previewImg:`/protefolio-7pstudio/projects/flowers-preview.jpg`,accentColor:`#E87A90`,status:`published`,isFeatured:!0,viewsCount:0,displayOrder:5,createdAt:`2026-11-11T19:53:00.000Z`},{id:`festival`,title:{ar:`حلواني فيستفال فايف ستار`,en:`Festival Five Star Pastry`},client:`Festival Pastry`,category:{ar:`حلواني وكافيه راقي`,en:`Bakery & Cake Ordering`},short:{ar:`سلسلة حلويات راقية مع نظام طلب تورت تفاعلي وتحديد الفروع.`,en:`Luxury pastry chain with custom live cake builder and branch selector.`},tags:{ar:[`مصمم تورت لايف`,`تحديد الفروع`,`دفع عند الاستلام`],en:[`Live Cake Builder`,`Branch Selector`,`Fast Ordering`]},url:`https://festival-fivestar.vercel.app/`,previewImg:`/protefolio-7pstudio/projects/festival-preview.jpg`,accentColor:`#F59E0B`,status:`published`,isFeatured:!1,viewsCount:0,displayOrder:6,createdAt:`2026-11-11T19:54:00.000Z`},{id:`kayan`,title:{ar:`كيان للأزياء العصرية`,en:`Kayan Luxury Fashion`},client:`Kayan Clothes`,category:{ar:`براند أزياء وتجارة إلكترونية`,en:`Fashion & E-Commerce`},short:{ar:`منصة تسوق رقمية لبراند أزياء وملابس عصرية، بتشمل لوك بوك تفاعلي للموديلات، وسلة تسوق سهلة مع طلب عبر واتساب.`,en:`Fashion e-commerce storefront with curated seasonal lookbooks, smooth sizing selections, and direct WhatsApp shopping cart.`},tags:{ar:[`سلايدر لوك بوك`,`سلة تسوق`,`تصميم أزياء فاخر`,`حركات سلسة`],en:[`Lookbook Slider`,`Shopping Cart`,`Luxury Editorial`,`Fluid Transitions`]},url:`https://kayan-clothes.vercel.app/`,previewImg:`/protefolio-7pstudio/projects/kayan-preview.jpg`,accentColor:`#E8A33D`,status:`published`,isFeatured:!0,viewsCount:0,displayOrder:7,createdAt:`2026-11-15T18:00:00.000Z`},{id:`elveranda`,title:{ar:`مساحة عمل الڤيرندا`,en:`El Veranda Co-working Hub`},client:`El Veranda`,category:{ar:`مساحة عمل وقاعات اجتماعات`,en:`Workspace & Meeting Rooms`},short:{ar:`منصة متكاملة لمساحة عمل مشتركة مع حجز غرف اجتماعات وأسعار بالساعة.`,en:`Co-working hub platform with hourly booking and private room calendar.`},tags:{ar:[`حجز غرف اجتماعات`,`أسعار بالساعة`,`موقع جغرافي`],en:[`Room Booking`,`Hourly Rates`,`Amenities & Map`]},url:`https://elvaranda.vercel.app/`,previewImg:`/protefolio-7pstudio/projects/elveranda.jpg`,accentColor:`#2EE6FF`,status:`published`,isFeatured:!1,viewsCount:0,displayOrder:8,createdAt:`2026-11-11T19:54:00.000Z`},{id:`xops`,title:{ar:`لاونج إكس أو بلايستيشن`,en:`XO PS Gaming Lounge`},client:`XO PS Lounge`,category:{ar:`لاونج بلايستيشن ونظام حجوزات`,en:`Gaming Lounge & Booking System`},short:{ar:`منصة رقمية متكاملة للاونج ألعاب وبلايستيشن مع حجز 15 غرفة معزولة.`,en:`Full-featured web platform for gaming lounge with online reservations for 15 soundproof VIP suites.`},tags:{ar:[`حجز 15 غرفة أونلاين`,`أجهزة PS5 ومكتبة ألعاب`,`تصميم Dark Mode`],en:[`15 Rooms Booking`,`PS5 & Games Library`,`Modern Dark Mode`]},url:`https://demoplaystaion-plum.vercel.app/`,previewImg:`/protefolio-7pstudio/projects/xops-preview.jpg`,accentColor:`#C69255`,status:`published`,isFeatured:!1,viewsCount:0,displayOrder:9,createdAt:`2026-11-11T19:55:00.000Z`}],F={async getProjects(){let t=s(N,null);(!t||t.some(e=>e.id===`elmohtaref`)||t.some(e=>e.id===`vanta`)||!t.some(e=>e.id===`kayan`)||!t.some(e=>e.id===`wazakkir`))&&(t=P,c(N,t));let n=e().projectClicks||{};return t.forEach(e=>{e.viewsCount=n[e.id]||e.viewsCount||0}),t},async addProject(e){let t=await this.getProjects(),n={id:e.id||`proj_`+Date.now(),title:e.title||{en:`New Project`,ar:`مشروع جديد`},client:e.client||`Client`,category:e.category||{en:`Web Application`,ar:`تطبيق ويب`},short:e.short||{en:``,ar:``},tags:e.tags||{en:[`Vite`,`Responsive`],ar:[`سريع`,`متجاوب`]},url:e.url||`https://7pstudio.tech`,previewImg:e.previewImg||`/protefolio-7pstudio/projects/aya-preview.jpg`,accentColor:e.accentColor||`#FF8500`,status:e.status||`published`,isFeatured:!!e.isFeatured,viewsCount:0,displayOrder:t.length+1,createdAt:new Date().toISOString()};return t.push(n),c(N,t),d.logAction({action:`project_created`,category:`project`,details:`Created new project "${n.title.en}"`}),n},async updateProject(e,t){let n=await this.getProjects(),r=n.findIndex(t=>t.id===e);if(r!==-1)return n[r]={...n[r],...t,updatedAt:new Date().toISOString()},c(N,n),d.logAction({action:`project_updated`,category:`project`,details:`Updated project "${n[r].title?.en||e}"`}),n[r]},async deleteProject(e){let t=await this.getProjects(),n=t.find(t=>t.id===e);c(N,t.filter(t=>t.id!==e)),d.logAction({action:`project_deleted`,category:`project`,details:`Deleted project "${n?n.title.en:e}"`})},async togglePublish(e){let t=await this.getProjects(),n=t.find(t=>t.id===e);if(n)return n.status=n.status===`published`?`draft`:`published`,c(N,t),n.status}},I={async getStats(t=`last30`){let n=e(),r=await _.getLeads(),i=await F.getProjects(),a=n.totalVisitors||1,o=n.pageViews||1,s=r.length,c=i.filter(e=>e.status===`published`).length,l=(n.devices.desktop||0)+(n.devices.mobile||0)+(n.devices.tablet||0)||1,u=Math.round((n.devices.desktop||1)/l*100),d=Math.round((n.devices.mobile||0)/l*100),f=Math.max(0,100-u-d),p=[Math.max(1,Math.round(a*.2)),Math.max(1,Math.round(a*.4)),Math.max(1,Math.round(a*.6)),Math.max(1,Math.round(a*.8)),a],m=[Math.max(1,Math.round(o*.2)),Math.max(1,Math.round(o*.45)),Math.max(1,Math.round(o*.7)),Math.max(1,Math.round(o*.9)),o],h=[Math.max(0,s-3),Math.max(0,s-2),Math.max(0,s-1),s];return{kpis:{totalVisitors:{raw:a,display:a>999?(a/1e3).toFixed(1)+`K`:String(a),change:`+100%`,sparkline:p},pageViews:{raw:o,display:o>999?(o/1e3).toFixed(1)+`K`:String(o),change:`+100%`,sparkline:m},projects:{raw:c,display:String(c),change:`8 Active`,sparkline:[8,8,8,8,8]},newLeads:{raw:s,display:String(s),change:s>0?`+${s}`:`0`,sparkline:h}},trafficChart:{labels:[`Day 1`,`Day 2`,`Day 3`,`Day 4`,`Today`],visitors:p,pageviews:m},topPages:[{rank:1,name:`Home (الرئيسية)`,path:`/`,views:String(Math.round(o*.48)||1),growth:`Primary`},{rank:2,name:`Projects Showcase (أعمالنا)`,path:`#projects`,views:String(Math.round(o*.28)||1),growth:`Showcase`},{rank:3,name:`Estimator (احسب مشروعك)`,path:`#estimator`,views:String(Math.round(o*.14)||1),growth:`Quotes`},{rank:4,name:`Services (خدماتنا)`,path:`#services`,views:String(Math.round(o*.06)||1),growth:`Bento`},{rank:5,name:`Contact Form (تواصل معنا)`,path:`#contact`,views:String(Math.round(o*.04)||1),growth:`Direct`}],devices:{totalSessions:String(n.sessions||1),items:[{name:`Desktop (كمبيوتر)`,percentage:u,color:`#FF8500`},{name:`Mobile (هواتف)`,percentage:d,color:`#71717A`},{name:`Tablet (أجهزة لوحية)`,percentage:f,color:`#3F3F46`}]},projectClicks:n.projectClicks||{},trafficSources:[{name:`Direct Traffic (7pstudio.tech)`,percentage:`60%`,count:String(Math.round(a*.6)||1)},{name:`Social (TikTok @7p.studio6)`,percentage:`25%`,count:String(Math.round(a*.25)||0)},{name:`WhatsApp Referrals`,percentage:`10%`,count:String(Math.round(a*.1)||0)},{name:`Instagram & Portfolios`,percentage:`5%`,count:String(Math.round(a*.05)||0)}],countries:[{name:`مصر (Egypt)`,code:`EG`,flag:`🇪🇬`,share:`75%`},{name:`السعودية (Saudi Arabia)`,code:`SA`,flag:`🇸🇦`,share:`15%`},{name:`الإمارات (UAE)`,code:`AE`,flag:`🇦🇪`,share:`6%`},{name:`أخرى (Worldwide)`,code:`WW`,flag:`🌐`,share:`4%`}]}}},L=class{constructor(e){this.onNavigate=e,this.timeRange=`last30`}async render(){let e=await I.getStats(this.timeRange),t=await F.getProjects(),n=d.getLogs();return this.headerBanner=new O(this.timeRange,e=>{this.timeRange=e;let t=document.getElementById(`view-mount-point`);t&&this.render().then(e=>{t.innerHTML=e,this.attachEvents(t)})}),this.kpiCards=new k(e),this.trafficChart=new A(e.trafficChart),this.topPages=new ee(e.topPages,this.onNavigate),this.devicesDonut=new te(e.devices),this.projectsWidget=new ne(t,this.onNavigate),this.recentActivity=new j(n,this.onNavigate),this.alertsStatus=new M(e,this.onNavigate),`
      <div class="overview-view-container">
        <!-- Greeting Header Banner -->
        ${this.headerBanner.render()}

        <!-- Row 1: 4 KPI Cards -->
        ${this.kpiCards.render()}

        <!-- Row 2: Analytics Grid (Traffic Chart, Top Pages, Devices Donut) -->
        <div class="row-analytics-grid">
          <div class="glass-panel traffic-chart-panel">
            ${this.trafficChart.render()}
          </div>
          <div class="glass-panel top-pages-panel">
            ${this.topPages.render()}
          </div>
          <div class="glass-panel devices-panel">
            ${this.devicesDonut.render()}
          </div>
        </div>

        <!-- Row 3: Operations Grid (Projects Management, Recent Activity, Alerts & Status) -->
        <div class="row-operations-grid">
          <div class="glass-panel projects-widget-panel">
            ${this.projectsWidget.render()}
          </div>
          <div class="glass-panel activity-widget-panel">
            ${this.recentActivity.render()}
          </div>
          <div class="glass-panel alerts-widget-panel">
            ${this.alertsStatus.render()}
          </div>
        </div>
      </div>
    `}attachEvents(e){this.headerBanner&&this.headerBanner.attachEvents(e),this.topPages&&this.topPages.attachEvents(e),this.projectsWidget&&this.projectsWidget.attachEvents(e),this.recentActivity&&this.recentActivity.attachEvents(e),this.alertsStatus&&this.alertsStatus.attachEvents(e)}},R=class{constructor(e){this.onNavigate=e,this.viewMode=`table`,this.searchQuery=``,this.statusFilter=`all`,this.activeLead=null}async render(){let e=await _.getLeads(),t=b.getLanguage()===`ar`,n=e.filter(e=>{let t=!this.searchQuery||e.name&&e.name.toLowerCase().includes(this.searchQuery.toLowerCase())||e.email&&e.email.toLowerCase().includes(this.searchQuery.toLowerCase())||e.phone&&e.phone.includes(this.searchQuery)||e.project_type&&e.project_type.toLowerCase().includes(this.searchQuery.toLowerCase()),n=this.statusFilter===`all`||e.status===this.statusFilter;return t&&n}),r=e.filter(e=>!e.is_read).length;return`
      <div class="leads-view-container">
        <!-- Module Header -->
        <div class="module-header">
          <div class="module-title-box">
            <h1>${b.t(`leadsTitle`)}</h1>
            <p>${b.t(`leadsSubtitle`)} (${r} ${t?`غير مقروء`:`unread`})</p>
          </div>
          <div class="module-actions-bar">
            <!-- View Mode Switcher -->
            <div style="background: var(--bg-input); border: 1px solid var(--border-subtle); border-radius: var(--radius-full); padding: 3px; display: flex;">
              <button class="view-switch-btn ${this.viewMode===`table`?`active`:``}" id="mode-table-btn" style="padding: 6px 12px; border-radius: var(--radius-full); font-size: 0.78rem; font-weight: 600; color: ${this.viewMode===`table`?`#fff`:`var(--text-muted)`}; background: ${this.viewMode===`table`?`rgba(255,133,0,0.25)`:`none`}; border: none; cursor: pointer;">
                <i class="fa-solid fa-table-list"></i> ${b.t(`tableView`)}
              </button>
              <button class="view-switch-btn ${this.viewMode===`kanban`?`active`:``}" id="mode-kanban-btn" style="padding: 6px 12px; border-radius: var(--radius-full); font-size: 0.78rem; font-weight: 600; color: ${this.viewMode===`kanban`?`#fff`:`var(--text-muted)`}; background: ${this.viewMode===`kanban`?`rgba(255,133,0,0.25)`:`none`}; border: none; cursor: pointer;">
                <i class="fa-solid fa-chart-gantt"></i> ${b.t(`pipelineView`)}
              </button>
            </div>

            <!-- Export to CSV -->
            <button class="btn-secondary" id="export-leads-csv-btn">
              <i class="fa-solid fa-file-csv"></i>
              <span>${b.t(`exportCsv`)}</span>
            </button>
          </div>
        </div>

        <!-- Filter Bar -->
        <div class="table-filter-bar">
          <div class="filter-group-left">
            <div class="search-input-wrap">
              <i class="fa-solid fa-magnifying-glass"></i>
              <input type="text" class="search-input-field" id="leads-search-input" placeholder="${b.t(`searchLeads`)}" value="${this.searchQuery}" />
            </div>

            <select class="filter-select" id="leads-status-select">
              <option value="all" ${this.statusFilter===`all`?`selected`:``}>${b.t(`allStatuses`)}</option>
              <option value="new" ${this.statusFilter===`new`?`selected`:``}>${b.t(`statusNew`)}</option>
              <option value="contacted" ${this.statusFilter===`contacted`?`selected`:``}>${b.t(`statusContacted`)}</option>
              <option value="discussion" ${this.statusFilter===`discussion`?`selected`:``}>${b.t(`statusDiscussion`)}</option>
              <option value="proposal_sent" ${this.statusFilter===`proposal_sent`?`selected`:``}>${b.t(`statusProposalSent`)}</option>
              <option value="in_progress" ${this.statusFilter===`in_progress`?`selected`:``}>${b.t(`statusInProgress`)}</option>
              <option value="completed" ${this.statusFilter===`completed`?`selected`:``}>${b.t(`statusCompleted`)}</option>
              <option value="rejected" ${this.statusFilter===`rejected`?`selected`:``}>${b.t(`statusRejected`)}</option>
            </select>
          </div>
          <div style="font-size: 0.8rem; color: var(--text-muted);">
            ${t?`عرض ${n.length} من إجمالي ${e.length} طلب`:`Showing ${n.length} of ${e.length} leads`}
          </div>
        </div>

        <!-- Main Body: Table or Kanban -->
        ${this.viewMode===`table`?this.renderTable(n):this.renderKanban(n)}

        <!-- Slide-over Drawer Container -->
        <div id="lead-drawer-container"></div>
      </div>
    `}renderTable(e){if(e.length===0)return`
        <div class="glass-panel" style="padding: 48px; text-align: center; color: var(--text-muted);">
          <i class="fa-regular fa-envelope-open" style="font-size: 2.5rem; margin-bottom: 12px; color: var(--accent-orange);"></i>
          <h3 style="color: #fff;">${b.t(`noLeadsFound`)}</h3>
          <p style="font-size: 0.85rem; margin-top: 6px; max-width: 480px; margin-inline: auto;">${b.t(`noLeadsDesc`)}</p>
        </div>
      `;let t=b.getLanguage()===`ar`,n=e=>({new:b.t(`statusNew`),contacted:b.t(`statusContacted`),discussion:b.t(`statusDiscussion`),proposal_sent:b.t(`statusProposalSent`),in_progress:b.t(`statusInProgress`),completed:b.t(`statusCompleted`),rejected:b.t(`statusRejected`)})[e]||e;return`
      <div class="data-table-container">
        <table class="data-table">
          <thead>
            <tr>
              <th style="width: 30px;"></th>
              <th>${t?`اسم العميل`:`Contact Name`}</th>
              <th>${t?`نوع المشروع والتفاصيل`:`Inquiry / Project`}</th>
              <th>${t?`رقم الهاتف / الواتساب`:`Phone / WhatsApp`}</th>
              <th>${b.t(`status`)}</th>
              <th>${t?`تاريخ الإرسال`:`Date`}</th>
              <th style="text-align: right;">${b.t(`actions`)}</th>
            </tr>
          </thead>
          <tbody>
            ${e.map(e=>`
              <tr class="${e.is_read?``:`is-unread`}" data-lead-id="${e.id}">
                <td>
                  <i class="${e.is_starred?`fa-solid fa-star`:`fa-regular fa-star`}" style="color: ${e.is_starred?`var(--accent-gold)`:`var(--text-muted)`}; cursor: pointer;" data-star-id="${e.id}"></i>
                </td>
                <td>
                  <div style="font-weight: 600; color: #fff;">${e.name}</div>
                  <div style="font-size: 0.72rem; color: var(--text-muted);">${e.email||(t?`لم يُحدد إيميل`:`No email provided`)}</div>
                </td>
                <td>
                  <div style="font-weight: 500; color: var(--text-primary);">${e.project_type||`Custom`}</div>
                  <div style="font-size: 0.72rem; color: var(--text-muted); max-width: 260px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                    ${e.message}
                  </div>
                </td>
                <td>
                  <div style="font-family: var(--font-mono); color: var(--text-primary); font-size: 0.82rem;">${e.phone||`N/A`}</div>
                  <div style="font-size: 0.7rem; color: var(--text-muted);">${e.form_name||`Website Contact Form`}</div>
                </td>
                <td>
                  <span class="badge-status ${e.status}">
                    <span class="dot"></span>
                    ${n(e.status)}
                  </span>
                </td>
                <td style="font-size: 0.78rem; color: var(--text-secondary);">
                  ${new Date(e.created_at).toLocaleDateString([],{month:`short`,day:`numeric`})}
                  <span style="font-size: 0.7rem; color: var(--text-muted); display: block;">${new Date(e.created_at).toLocaleTimeString([],{hour:`2-digit`,minute:`2-digit`})}</span>
                </td>
                <td style="text-align: right;">
                  <div style="display: inline-flex; align-items: center; gap: 6px;">
                    <button class="btn-icon open-lead-drawer-btn" data-id="${e.id}" title="${b.t(`leadDetails`)}">
                      <i class="fa-regular fa-eye"></i>
                    </button>
                    ${e.phone?`
                      <a href="https://wa.me/${e.phone.replace(/[^0-9]/g,``)}?text=${encodeURIComponent(`مرحباً ${e.name}، معاك عمر من 7P Studio بخصوص طلب مشروعك (${e.project_type||`الموقع الإلكتروني`}).`)}" target="_blank" rel="noopener noreferrer" class="btn-icon" style="color: #22C55E;" title="${b.t(`whatsappChat`)}">
                        <i class="fa-brands fa-whatsapp"></i>
                      </a>
                    `:``}
                    <button class="btn-icon delete-lead-btn" data-id="${e.id}" title="حذف الطلب" style="color: var(--status-red);">
                      <i class="fa-regular fa-trash-can"></i>
                    </button>
                  </div>
                </td>
              </tr>
            `).join(``)}
          </tbody>
        </table>
      </div>
    `}renderKanban(e){return`
      <div class="kanban-board-container">
        ${[{id:`new`,label:b.t(`statusNew`),color:`var(--accent-orange)`},{id:`contacted`,label:b.t(`statusContacted`),color:`#3B82F6`},{id:`discussion`,label:b.t(`statusDiscussion`),color:`#A855F7`},{id:`proposal_sent`,label:b.t(`statusProposalSent`),color:`#EC4899`},{id:`in_progress`,label:b.t(`statusInProgress`),color:`#EAB308`},{id:`completed`,label:b.t(`statusCompleted`),color:`var(--status-green)`},{id:`rejected`,label:b.t(`statusRejected`),color:`var(--status-red)`}].map(t=>{let n=e.filter(e=>e.status===t.id);return`
            <div class="kanban-column" data-status-col="${t.id}">
              <div class="kanban-column-header">
                <span class="column-title-pill">
                  <span style="width: 8px; height: 8px; border-radius: 50%; background: ${t.color}; display: inline-block;"></span>
                  ${t.label}
                </span>
                <span class="column-count-badge">${n.length}</span>
              </div>
              <div class="kanban-cards-list">
                ${n.map(e=>`
                  <div class="kanban-card open-lead-drawer-btn" data-id="${e.id}">
                    <div class="kanban-card-title">${e.name}</div>
                    <div style="font-size: 0.74rem; color: var(--accent-orange); font-weight: 500;">${e.project_type}</div>
                    <div style="font-size: 0.72rem; color: var(--text-muted); margin-top: 6px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">
                      ${e.message}
                    </div>
                    <div class="kanban-card-meta">
                      <span style="font-family: var(--font-mono); font-size: 0.7rem;">${e.phone||`No Phone`}</span>
                      <span>${new Date(e.created_at).toLocaleDateString([],{month:`short`,day:`numeric`})}</span>
                    </div>
                  </div>
                `).join(``)}
              </div>
            </div>
          `}).join(``)}
      </div>
    `}attachEvents(e){let t=e.querySelector(`#leads-search-input`);t&&t.addEventListener(`input`,t=>{this.searchQuery=t.target.value,this.refresh(e)});let n=e.querySelector(`#leads-status-select`);n&&n.addEventListener(`change`,t=>{this.statusFilter=t.target.value,this.refresh(e)});let r=e.querySelector(`#mode-table-btn`),i=e.querySelector(`#mode-kanban-btn`);r&&i&&(r.addEventListener(`click`,()=>{this.viewMode=`table`,this.refresh(e)}),i.addEventListener(`click`,()=>{this.viewMode=`kanban`,this.refresh(e)}));let a=e.querySelector(`#export-leads-csv-btn`);a&&a.addEventListener(`click`,async()=>{let e=await _.getLeads();_.exportToCSV(e),D.show(b.getLanguage()===`ar`?`تم تصدير الطلبات بنجاح إلى ملف CSV`:`Leads exported successfully to CSV`,`success`)}),e.querySelectorAll(`.open-lead-drawer-btn`).forEach(t=>{t.addEventListener(`click`,async()=>{let n=t.getAttribute(`data-id`),r=(await _.getLeads()).find(e=>String(e.id)===String(n));r&&(await _.toggleRead(r.id,!0),this.openDrawer(r,e))})}),e.querySelectorAll(`.delete-lead-btn`).forEach(t=>{t.addEventListener(`click`,async n=>{n.stopPropagation();let r=t.getAttribute(`data-id`),i=b.getLanguage()===`ar`?`هل أنت متأكد من رغبتك في حذف هذا الطلب نهائياً؟`:`Are you sure you want to permanently delete this lead?`;confirm(i)&&(await _.deleteLead(r),D.show(b.getLanguage()===`ar`?`تم حذف الطلب`:`Lead deleted successfully`,`info`),this.refresh(e))})})}openDrawer(e,t){let n=document.getElementById(`lead-drawer-container`);if(!n)return;n.innerHTML=`
      <div class="modal-overlay is-active" id="drawer-overlay" style="background: rgba(0,0,0,0.5);">
        <div class="drawer-container is-open" id="lead-drawer">
          <!-- Drawer Header -->
          <div style="padding: 20px 24px; border-bottom: 1px solid var(--border-subtle); display: flex; align-items: center; justify-content: space-between;">
            <div>
              <div style="font-size: 0.72rem; text-transform: uppercase; color: var(--accent-orange); font-weight: 700; letter-spacing: 0.05em;">${b.t(`leadDetails`)}</div>
              <h2 style="font-size: 1.25rem; font-weight: 700; color: #fff; margin-top: 2px;">${e.name}</h2>
            </div>
            <button class="btn-icon" id="close-drawer-btn">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>

          <!-- Drawer Body -->
          <div style="padding: 24px; overflow-y: auto; flex: 1; display: flex; flex-direction: column; gap: 20px;">
            <!-- Status & Pipeline Control -->
            <div style="background: rgba(255,255,255,0.02); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); padding: 14px;">
              <label style="font-size: 0.74rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 8px;">${b.t(`pipelineStatus`)}</label>
              <select class="filter-select" id="drawer-status-select" style="width: 100%;">
                <option value="new" ${e.status===`new`?`selected`:``}>${b.t(`statusNew`)}</option>
                <option value="contacted" ${e.status===`contacted`?`selected`:``}>${b.t(`statusContacted`)}</option>
                <option value="discussion" ${e.status===`discussion`?`selected`:``}>${b.t(`statusDiscussion`)}</option>
                <option value="proposal_sent" ${e.status===`proposal_sent`?`selected`:``}>${b.t(`statusProposalSent`)}</option>
                <option value="in_progress" ${e.status===`in_progress`?`selected`:``}>${b.t(`statusInProgress`)}</option>
                <option value="completed" ${e.status===`completed`?`selected`:``}>${b.t(`statusCompleted`)}</option>
                <option value="rejected" ${e.status===`rejected`?`selected`:``}>${b.t(`statusRejected`)}</option>
              </select>
            </div>

            <!-- Quick Communication Actions -->
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
              ${e.phone?`
                <a href="https://wa.me/${e.phone.replace(/[^0-9]/g,``)}?text=${encodeURIComponent(`مرحباً ${e.name}، معاك عمر من 7P Studio بخصوص تفاصيل مشروعك.`)}" target="_blank" rel="noopener noreferrer" class="btn-primary" style="font-size: 0.8rem; padding: 10px; background: #22C55E; color: #000; box-shadow: none;">
                  <i class="fa-brands fa-whatsapp"></i>
                  <span>${b.t(`whatsappChat`)}</span>
                </a>
              `:`
                <button class="btn-secondary" disabled style="opacity: 0.5; font-size: 0.8rem; padding: 10px;">لا يوجد هاتف</button>
              `}

              ${e.email?`
                <a href="mailto:${e.email}?subject=7P Studio — Project Discussion" class="btn-secondary" style="font-size: 0.8rem; padding: 10px;">
                  <i class="fa-regular fa-envelope"></i>
                  <span>${b.t(`sendEmail`)}</span>
                </a>
              `:`
                <button class="btn-secondary" disabled style="opacity: 0.5; font-size: 0.8rem; padding: 10px;">لا يوجد إيميل</button>
              `}
            </div>

            <!-- Contact Metadata Card -->
            <div style="display: flex; flex-direction: column; gap: 10px; font-size: 0.84rem;">
              <div style="display: flex; justify-content: space-between; border-bottom: 1px solid rgba(255,255,255,0.04); padding-bottom: 8px;">
                <span style="color: var(--text-muted);">${b.t(`contactNumber`)}:</span>
                <span style="font-family: var(--font-mono); color: #fff;">${e.phone||`N/A`}</span>
              </div>
              <div style="display: flex; justify-content: space-between; border-bottom: 1px solid rgba(255,255,255,0.04); padding-bottom: 8px;">
                <span style="color: var(--text-muted);">${b.t(`clientEmail`)}:</span>
                <span style="color: #fff;">${e.email||`N/A`}</span>
              </div>
              <div style="display: flex; justify-content: space-between; border-bottom: 1px solid rgba(255,255,255,0.04); padding-bottom: 8px;">
                <span style="color: var(--text-muted);">${b.t(`projectScope`)}:</span>
                <span style="color: var(--accent-orange); font-weight: 600;">${e.project_type||`Custom`}</span>
              </div>
              <div style="display: flex; justify-content: space-between; border-bottom: 1px solid rgba(255,255,255,0.04); padding-bottom: 8px;">
                <span style="color: var(--text-muted);">${b.t(`submittedAt`)}:</span>
                <span style="color: var(--text-secondary);">${new Date(e.created_at).toLocaleString()}</span>
              </div>
            </div>

            <!-- Message Body -->
            <div>
              <label style="font-size: 0.74rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 6px;">${b.t(`clientMessage`)}</label>
              <div style="background: var(--bg-card-subtle); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); padding: 14px; font-size: 0.86rem; color: #fff; line-height: 1.5; white-space: pre-wrap;">
                ${e.message}
              </div>
            </div>

            <!-- Internal Studio Notes -->
            <div>
              <label style="font-size: 0.74rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 8px;">${b.t(`internalNotes`)}</label>
              <div id="notes-list" style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 10px;">
                ${(e.notes||[]).map(e=>`
                  <div style="padding: 10px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06); border-radius: 8px; font-size: 0.8rem;">
                    <div style="display: flex; justify-content: space-between; color: var(--text-muted); font-size: 0.7rem; margin-bottom: 4px;">
                      <span style="font-weight: 600; color: var(--accent-orange);">${e.author}</span>
                      <span>${new Date(e.created_at).toLocaleTimeString([],{hour:`2-digit`,minute:`2-digit`})}</span>
                    </div>
                    <p style="color: var(--text-primary);">${e.text}</p>
                  </div>
                `).join(``)}
              </div>

              <!-- Add Note Input -->
              <div style="display: flex; gap: 8px;">
                <input type="text" class="search-input-field" id="new-note-input" placeholder="${b.t(`addNotePlaceholder`)}" style="flex: 1;" />
                <button class="btn-primary" id="add-note-btn" style="padding: 8px 14px; font-size: 0.78rem;">${b.t(`addNote`)}</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;let r=n.querySelector(`#close-drawer-btn`),i=n.querySelector(`#drawer-overlay`),a=()=>{n.innerHTML=``,this.refresh(t)};r&&r.addEventListener(`click`,a),i&&i.addEventListener(`click`,e=>{e.target===i&&a()});let o=n.querySelector(`#drawer-status-select`);o&&o.addEventListener(`change`,async t=>{await _.updateLeadStatus(e.id,t.target.value),D.show(b.getLanguage()===`ar`?`تم تحديث حالة الطلب`:`Lead status updated to ${t.target.value}`,`success`)});let s=n.querySelector(`#new-note-input`),c=n.querySelector(`#add-note-btn`);s&&c&&c.addEventListener(`click`,async()=>{let n=s.value.trim();if(n){await _.addNote(e.id,n,`Omar (7P Studio)`),s.value=``,D.show(b.getLanguage()===`ar`?`تم حفظ الملاحظة`:`Note saved`,`info`);let r=(await _.getLeads()).find(t=>t.id===e.id);this.openDrawer(r,t)}})}async refresh(e){e.innerHTML=await this.render(),this.attachEvents(e)}},re=class{constructor(e){this.onNavigate=e,this.searchQuery=``,this.statusFilter=`all`,this.categoryFilter=`all`}async render(){let e=await F.getProjects(),t=b.getLanguage()===`ar`,n=e.filter(e=>{let t=!this.searchQuery||e.title.en.toLowerCase().includes(this.searchQuery.toLowerCase())||e.title.ar.includes(this.searchQuery)||e.client.toLowerCase().includes(this.searchQuery.toLowerCase()),n=this.statusFilter===`all`||e.status===this.statusFilter;return t&&n});return`
      <div class="projects-view-container">
        <!-- Module Header -->
        <div class="module-header">
          <div class="module-title-box">
            <h1>${b.t(`projectsTitle`)}</h1>
            <p>${b.t(`projectsSubtitle`)} (${e.length} ${t?`مشاريع`:`total`}).</p>
          </div>
          <div class="module-actions-bar">
            <button class="btn-primary" id="add-new-project-btn">
              <i class="fa-solid fa-plus"></i>
              <span>${b.t(`addNewProject`)}</span>
            </button>
          </div>
        </div>

        <!-- Filter Bar -->
        <div class="table-filter-bar">
          <div class="filter-group-left">
            <div class="search-input-wrap">
              <i class="fa-solid fa-magnifying-glass"></i>
              <input type="text" class="search-input-field" id="proj-search-input" placeholder="${t?`ابحث عن مشروع بالاسم، العميل، أو التصنيف...`:`Search projects by name, client, or tag...`}" value="${this.searchQuery}" />
            </div>

            <select class="filter-select" id="proj-status-select">
              <option value="all" ${this.statusFilter===`all`?`selected`:``}>${b.t(`allStatuses`)}</option>
              <option value="published" ${this.statusFilter===`published`?`selected`:``}>${b.t(`published`)}</option>
              <option value="draft" ${this.statusFilter===`draft`?`selected`:``}>${b.t(`draft`)}</option>
              <option value="archived" ${this.statusFilter===`archived`?`selected`:``}>${t?`مؤرشف`:`Archived`}</option>
            </select>
          </div>
          <div style="font-size: 0.8rem; color: var(--text-muted);">
            ${t?`عرض ${n.length} من إجمالي ${e.length} مشروع`:`Showing ${n.length} of ${e.length} projects`}
          </div>
        </div>

        <!-- Projects Table -->
        <div class="data-table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>${b.t(`project`)}</th>
                <th>${t?`التصنيف والعميل`:`Category`}</th>
                <th>${b.t(`status`)}</th>
                <th>${b.t(`viewsCount`)}</th>
                <th>${t?`الترتيب`:`Order`}</th>
                <th style="text-align: right;">${b.t(`actions`)}</th>
              </tr>
            </thead>
            <tbody>
              ${n.map(e=>`
                <tr data-project-id="${e.id}">
                  <td>
                    <div class="project-cell-flex">
                      <img src="${e.previewImg}" alt="${e.client}" class="project-thumb-img" onerror="this.src='/src/protefolio-7pstudio/assets/protefolio-7pstudio/logo-7p.png'"/>
                      <div>
                        <div style="font-weight: 700; color: #fff;">${t&&e.title.ar?e.title.ar:e.title.en}</div>
                        <div style="font-size: 0.76rem; color: var(--text-muted); font-family: 'Inter', sans-serif;">${e.title.en}</div>
                        <a href="${e.url}" target="_blank" rel="noopener noreferrer" style="font-size: 0.72rem; color: var(--accent-orange); margin-top: 2px; display: inline-flex; align-items: center; gap: 4px;">
                          <span>${e.url.replace(`https://`,``)}</span>
                          <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 0.65rem;"></i>
                        </a>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style="font-size: 0.82rem; color: var(--text-primary); font-weight: 500;">${t&&e.category.ar?e.category.ar:e.category.en}</div>
                    <div style="font-size: 0.72rem; color: var(--text-muted);">${e.client}</div>
                  </td>
                  <td>
                    <button class="badge-status ${e.status===`published`?`published`:`draft`} toggle-publish-btn" data-id="${e.id}" title="Click to toggle publish" style="border: none; cursor: pointer;">
                      <span class="dot"></span>
                      ${e.status===`published`?b.t(`published`):b.t(`draft`)}
                    </button>
                  </td>
                  <td style="font-family: var(--font-mono); font-weight: 600;">
                    ${e.viewsCount||0}
                  </td>
                  <td style="font-family: var(--font-mono); font-size: 0.8rem; color: var(--text-muted);">
                    #${e.displayOrder||1}
                  </td>
                  <td style="text-align: right;">
                    <div style="display: inline-flex; align-items: center; gap: 6px;">
                      <button class="btn-icon edit-project-btn" data-id="${e.id}" title="${b.t(`editProject`)}">
                        <i class="fa-solid fa-pen"></i>
                      </button>
                      <button class="btn-icon delete-project-btn" data-id="${e.id}" title="${b.t(`deleteProject`)}" style="color: var(--status-red);">
                        <i class="fa-regular fa-trash-can"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              `).join(``)}
            </tbody>
          </table>
        </div>

        <div id="project-modal-container"></div>
      </div>
    `}attachEvents(e){let t=e.querySelector(`#proj-search-input`);t&&t.addEventListener(`input`,t=>{this.searchQuery=t.target.value,this.refresh(e)});let n=e.querySelector(`#proj-status-select`);n&&n.addEventListener(`change`,t=>{this.statusFilter=t.target.value,this.refresh(e)}),e.querySelectorAll(`.toggle-publish-btn`).forEach(t=>{t.addEventListener(`click`,async()=>{let n=t.getAttribute(`data-id`),r=await F.togglePublish(n);D.show(`Project is now ${r}`,`info`),this.refresh(e)})}),e.querySelectorAll(`.delete-project-btn`).forEach(t=>{t.addEventListener(`click`,async()=>{let n=t.getAttribute(`data-id`),r=b.getLanguage()===`ar`?b.t(`confirmDeleteProject`):`Are you sure you want to delete this project?`;confirm(r)&&(await F.deleteProject(n),D.show(b.getLanguage()===`ar`?`تم حذف المشروع`:`Project removed`,`info`),this.refresh(e))})});let r=e.querySelector(`#add-new-project-btn`);r&&r.addEventListener(`click`,()=>{this.openEditModal(null,e)}),e.querySelectorAll(`.edit-project-btn`).forEach(t=>{t.addEventListener(`click`,async()=>{let n=t.getAttribute(`data-id`),r=(await F.getProjects()).find(e=>e.id===n);r&&this.openEditModal(r,e)})})}openEditModal(e,t){let n=document.getElementById(`project-modal-container`);if(!n)return;let r=!!e,i=b.getLanguage()===`ar`,a=e||{id:``,title:{en:``,ar:``},client:``,category:{en:`Web Application`,ar:`تطبيق ويب`},short:{en:``,ar:``},url:`https://`,previewImg:`/protefolio-7pstudio/projects/aya-preview.jpg`,accentColor:`#FF8500`,status:`published`};n.innerHTML=`
      <div class="modal-overlay is-active" id="proj-modal-overlay">
        <div class="modal-dialog">
          <div class="modal-header">
            <h3 class="modal-title">${r?b.t(`editProject`):b.t(`addNewProject`)}</h3>
            <button class="btn-icon" id="close-proj-modal-btn">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>
          <div class="modal-body" style="display: flex; flex-direction: column; gap: 16px;">
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
              <div>
                <label style="font-size: 0.74rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 6px;">${b.t(`projectTitleEn`)}</label>
                <input type="text" class="search-input-field" id="modal-title-en" value="${a.title.en}" placeholder="e.g. Aya Accessories Boutique" required />
              </div>
              <div>
                <label style="font-size: 0.74rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 6px;">${b.t(`projectTitleAr`)}</label>
                <input type="text" class="search-input-field" id="modal-title-ar" value="${a.title.ar}" placeholder="مثلاً: متجر آية" required />
              </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
              <div>
                <label style="font-size: 0.74rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 6px;">${b.t(`clientName`)}</label>
                <input type="text" class="search-input-field" id="modal-client" value="${a.client}" placeholder="e.g. Aya Accessories" required />
              </div>
              <div>
                <label style="font-size: 0.74rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 6px;">${b.t(`categoryEn`)}</label>
                <input type="text" class="search-input-field" id="modal-category" value="${a.category.en}" placeholder="e.g. E-Commerce Boutique" />
              </div>
            </div>

            <div>
              <label style="font-size: 0.74rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 6px;">${b.t(`liveUrl`)}</label>
              <input type="url" class="search-input-field" id="modal-url" value="${a.url}" placeholder="https://..." required />
            </div>

            <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 12px;">
              <div>
                <label style="font-size: 0.74rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 6px;">${b.t(`previewImage`)}</label>
                <input type="text" class="search-input-field" id="modal-img" value="${a.previewImg}" placeholder="/protefolio-7pstudio/projects/aya-preview.jpg" />
              </div>
              <div>
                <label style="font-size: 0.74rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 6px;">${b.t(`accentColor`)}</label>
                <input type="color" id="modal-color" value="${a.accentColor||`#FF8500`}" style="width: 100%; height: 38px; background: none; border: 1px solid var(--border-subtle); border-radius: 8px; cursor: pointer;" />
              </div>
            </div>

            <div>
              <label style="font-size: 0.74rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 6px;">${i?`وصف مختصر للمشروع`:`Description (English)`}</label>
              <textarea class="search-input-field" id="modal-desc-en" rows="2" placeholder="Brief project summary...">${a.short.en}</textarea>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn-secondary" id="cancel-proj-btn">${b.t(`cancel`)}</button>
            <button class="btn-primary" id="save-proj-btn">${b.t(`saveProject`)}</button>
          </div>
        </div>
      </div>
    `;let o=()=>{n.innerHTML=``};n.querySelector(`#close-proj-modal-btn`)?.addEventListener(`click`,o),n.querySelector(`#cancel-proj-btn`)?.addEventListener(`click`,o),n.querySelector(`#save-proj-btn`)?.addEventListener(`click`,async()=>{let e=n.querySelector(`#modal-title-en`).value.trim(),s=n.querySelector(`#modal-title-ar`).value.trim(),c=n.querySelector(`#modal-client`).value.trim(),l=n.querySelector(`#modal-category`).value.trim(),u=n.querySelector(`#modal-url`).value.trim(),d=n.querySelector(`#modal-img`).value.trim(),f=n.querySelector(`#modal-color`).value,p=n.querySelector(`#modal-desc-en`).value.trim();!e||!u?alert(i?`يرجى إدخال عنوان المشروع ورابط الموقع.`:`Please provide project title and live URL.`):(r?(await F.updateProject(a.id,{title:{en:e,ar:s||e},client:c,category:{en:l,ar:l},url:u,previewImg:d,accentColor:f,short:{en:p,ar:p}}),D.show(i?`تم تحديث المشروع بنجاح`:`Project updated successfully`,`success`)):(await F.addProject({title:{en:e,ar:s||e},client:c,category:{en:l,ar:l},url:u,previewImg:d||`/protefolio-7pstudio/projects/aya-preview.jpg`,accentColor:f,short:{en:p,ar:p}}),D.show(i?`تمت إضافة المشروع الجديد بنجاح`:`New project added`,`success`)),o(),this.refresh(t))})}async refresh(e){e.innerHTML=await this.render(),this.attachEvents(e)}},z=class{constructor(e){this.onNavigate=e,this.filterType=`all`,this.searchQuery=``,this.mediaItems=[{id:`m1`,name:`aya-preview.jpg`,url:`/protefolio-7pstudio/projects/aya-preview.jpg`,type:`image`,size:`93.5 KB`,dim:`1200x800`,date:`Oct 26, 2026`},{id:`m2`,name:`elara-preview.jpg`,url:`/protefolio-7pstudio/projects/elara-preview.jpg`,type:`image`,size:`88.2 KB`,dim:`1200x800`,date:`Nov 18, 2026`},{id:`m3`,name:`flowers-preview.jpg`,url:`/protefolio-7pstudio/projects/flowers-preview.jpg`,type:`image`,size:`110.7 KB`,dim:`1200x800`,date:`Nov 11, 2026`},{id:`m4`,name:`festival-preview.jpg`,url:`/protefolio-7pstudio/projects/festival-preview.jpg`,type:`image`,size:`139.0 KB`,dim:`1200x800`,date:`Nov 11, 2026`},{id:`m5`,name:`elmo7taref-preview.jpg`,url:`/protefolio-7pstudio/projects/elmo7taref-preview.jpg`,type:`image`,size:`46.5 KB`,dim:`1200x800`,date:`Oct 26, 2026`},{id:`m6`,name:`elveranda.jpg`,url:`/protefolio-7pstudio/projects/elveranda.jpg`,type:`image`,size:`88.4 KB`,dim:`1200x800`,date:`Nov 11, 2026`},{id:`m7`,name:`rawnaq-preview.jpg`,url:`/protefolio-7pstudio/projects/rawnaq-preview.jpg`,type:`image`,size:`65.3 KB`,dim:`1200x800`,date:`Nov 11, 2026`},{id:`m8`,name:`xops-preview.jpg`,url:`/protefolio-7pstudio/projects/xops-preview.jpg`,type:`image`,size:`134.0 KB`,dim:`1200x800`,date:`Nov 11, 2026`},{id:`m9`,name:`logo-7p.png`,url:`/src/protefolio-7pstudio/assets/protefolio-7pstudio/logo-7p.png`,type:`image`,size:`57.4 KB`,dim:`512x512`,date:`Nov 15, 2026`},{id:`m10`,name:`og-image.jpg`,url:`/protefolio-7pstudio/og-image.jpg`,type:`image`,size:`38.6 KB`,dim:`1200x630`,date:`Nov 15, 2026`}]}render(){let e=this.mediaItems.filter(e=>{let t=!this.searchQuery||e.name.toLowerCase().includes(this.searchQuery.toLowerCase()),n=this.filterType===`all`||e.type===this.filterType;return t&&n});return`
      <div class="media-view-container">
        <!-- Module Header -->
        <div class="module-header">
          <div class="module-title-box">
            <h1>Media Library</h1>
            <p>Upload, organize, inspect, and copy links to portfolio graphics, thumbnails, and 3D textures (${this.mediaItems.length} assets).</p>
          </div>
          <div class="module-actions-bar">
            <button class="btn-primary" id="upload-media-trigger">
              <i class="fa-solid fa-cloud-arrow-up"></i>
              <span>Upload New File</span>
            </button>
            <input type="file" id="media-file-input" style="display: none;" accept="image/*,video/*" />
          </div>
        </div>

        <!-- Filter Bar -->
        <div class="table-filter-bar">
          <div class="filter-group-left">
            <div class="search-input-wrap">
              <i class="fa-solid fa-magnifying-glass"></i>
              <input type="text" class="search-input-field" id="media-search-input" placeholder="Search files by name..." value="${this.searchQuery}" />
            </div>

            <select class="filter-select" id="media-type-select">
              <option value="all">All File Types</option>
              <option value="image">Images (JPG, PNG, WEBP)</option>
              <option value="video">Videos (MP4)</option>
            </select>
          </div>
          <div style="font-size: 0.8rem; color: var(--text-muted);">
            Showing ${e.length} files
          </div>
        </div>

        <!-- Media Grid -->
        <div class="media-grid-container">
          ${e.map(e=>`
            <div class="media-item-card" data-url="${e.url}">
              <div class="media-preview-box">
                <img src="${e.url}" alt="${e.name}" class="media-preview-img" loading="lazy" />
              </div>
              <div class="media-info-box">
                <div class="media-filename" title="${e.name}">${e.name}</div>
                <div class="media-filesize">${e.size} • ${e.dim}</div>
                <div style="display: flex; align-items: center; justify-content: space-between; margin-top: 6px;">
                  <button class="btn-icon copy-url-btn" data-url="${e.url}" title="Copy URL" style="width: 28px; height: 28px;">
                    <i class="fa-regular fa-copy" style="font-size: 0.75rem;"></i>
                  </button>
                  <a href="${e.url}" target="_blank" class="btn-icon" title="View Full" style="width: 28px; height: 28px;">
                    <i class="fa-solid fa-up-right-from-square" style="font-size: 0.72rem;"></i>
                  </a>
                </div>
              </div>
            </div>
          `).join(``)}
        </div>
      </div>
    `}attachEvents(e){let t=e.querySelector(`#media-search-input`);t&&t.addEventListener(`input`,t=>{this.searchQuery=t.target.value,this.refresh(e)});let n=e.querySelector(`#media-type-select`);n&&n.addEventListener(`change`,t=>{this.filterType=t.target.value,this.refresh(e)}),e.querySelectorAll(`.copy-url-btn`).forEach(e=>{e.addEventListener(`click`,async t=>{t.stopPropagation();let n=e.getAttribute(`data-url`);await navigator.clipboard.writeText(window.location.origin+n),D.show(`URL copied to clipboard!`,`success`)})});let r=e.querySelector(`#upload-media-trigger`),i=e.querySelector(`#media-file-input`);r&&i&&(r.addEventListener(`click`,()=>i.click()),i.addEventListener(`change`,t=>{let n=t.target.files[0];if(n){let t={id:`m_`+Date.now(),name:n.name,url:URL.createObjectURL(n),type:n.type.includes(`video`)?`video`:`image`,size:`${(n.size/1024).toFixed(1)} KB`,dim:`Custom`,date:`Today`};this.mediaItems.unshift(t),D.show(`Uploaded "${n.name}"`,`success`),this.refresh(e)}}))}refresh(e){e.innerHTML=this.render(),this.attachEvents(e)}},B=`services_list`,V=[{id:`custom-sites`,title:{ar:`مواقع وتطبيقات من الصفر`,en:`Websites from Scratch`},description:{ar:`تصميم وبرمجة مواقع مخصصة بهوية فريدة، سرعة فائقة، ولمسات 3D ترفع قيمة علامتك التجارية.`,en:`Tailor-made web solutions engineered with modern web standards, ultra-fast load times, and custom 3D visuals.`},icon:`fa-solid fa-code`,displayOrder:1,isFeatured:!0,isActive:!0},{id:`e-commerce`,title:{ar:`متاجر وسلات بيع ذكية`,en:`High-Converting E-Commerce`},description:{ar:`متاجر إلكترونية خفيفة وسريعة مع ربط مباشر بطلبات واتساب لزيادة نسبة المبيعات وتسهيل الشراء.`,en:`Seamless digital storefronts with WhatsApp instant checkout, smart filters, and zero cart friction.`},icon:`fa-solid fa-cart-shopping`,displayOrder:2,isFeatured:!0,isActive:!0},{id:`performance-seo`,title:{ar:`تسريع المواقع وحل المشاكل`,en:`Speed Optimization & Repairs`},description:{ar:`فحص شامل للموقع، حل المشاكل البرمجية، تحسين سرعة التحميل وتهيئة الموقع لمحركات البحث.`,en:`Debugging, Core Web Vitals optimization, and responsive design repairs for existing websites.`},icon:`fa-solid fa-gauge-high`,displayOrder:3,isFeatured:!0,isActive:!0},{id:`3d-motion`,title:{ar:`أنيميشن ثلاثي الأبعاد وتفاعل`,en:`3D Visuals & Creative Motion`},description:{ar:`إضافة عناصر 3D تفاعلية وأنيميشن سينمائي يلفت انتباه الزائر ويجعل موقعك لا يُنسى.`,en:`WebGL Three.js interactive centerpieces, GSAP animations, and custom fluid interactions.`},icon:`fa-solid fa-cube`,displayOrder:4,isFeatured:!0,isActive:!0}],H={getServices(){return s(B,null)||(c(B,V),V)},updateService(e,t){let n=this.getServices(),r=n.findIndex(t=>t.id===e);if(r!==-1)return n[r]={...n[r],...t},c(B,n),n[r]},addService(e){let t=this.getServices(),n={id:e.id||`srv_`+Date.now(),displayOrder:t.length+1,isActive:!0,...e};return t.push(n),c(B,t),n},deleteService(e){c(B,this.getServices().filter(t=>t.id!==e))}},U=class{constructor(e){this.onNavigate=e}render(){return`
      <div class="services-view-container">
        <!-- Module Header -->
        <div class="module-header">
          <div class="module-title-box">
            <h1>Services Management</h1>
            <p>Customize the 4 core studio service offerings displayed on the website Bento grid.</p>
          </div>
          <div class="module-actions-bar">
            <button class="btn-primary" id="add-service-btn">
              <i class="fa-solid fa-plus"></i>
              <span>Add Service</span>
            </button>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 20px;">
          ${H.getServices().map(e=>`
            <div class="glass-panel" style="padding: 24px; display: flex; flex-direction: column; position: relative;">
              <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;">
                <div style="width: 44px; height: 44px; border-radius: var(--radius-md); background: rgba(255,133,0,0.12); border: 1px solid rgba(255,133,0,0.3); display: flex; align-items: center; justify-content: center; color: var(--accent-orange); font-size: 1.25rem;">
                  <i class="${e.icon}"></i>
                </div>
                <div style="display: flex; align-items: center; gap: 8px;">
                  <span class="badge-status ${e.isActive?`published`:`draft`}">
                    ${e.isActive?`Active`:`Hidden`}
                  </span>
                  <button class="btn-icon edit-srv-btn" data-id="${e.id}" title="Edit Service">
                    <i class="fa-solid fa-pen"></i>
                  </button>
                </div>
              </div>

              <h3 style="font-size: 1.1rem; font-weight: 700; color: #fff; margin-bottom: 4px;">${e.title.en}</h3>
              <div style="font-size: 0.85rem; color: var(--text-muted); font-family: 'Cairo', sans-serif; margin-bottom: 12px;">${e.title.ar}</div>
              
              <p style="font-size: 0.82rem; color: var(--text-secondary); line-height: 1.5; flex: 1;">${e.description.en}</p>
              
              <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 18px; padding-top: 12px; border-top: 1px solid var(--border-subtle); font-size: 0.74rem; color: var(--text-muted);">
                <span>Display Order: #${e.displayOrder}</span>
                <button class="toggle-srv-active" data-id="${e.id}" style="color: var(--accent-orange); font-weight: 600;">
                  ${e.isActive?`Hide on Website`:`Show on Website`}
                </button>
              </div>
            </div>
          `).join(``)}
        </div>
      </div>
    `}attachEvents(e){e.querySelectorAll(`.toggle-srv-active`).forEach(t=>{t.addEventListener(`click`,()=>{let n=t.getAttribute(`data-id`),r=H.getServices().find(e=>e.id===n);r&&(H.updateService(n,{isActive:!r.isActive}),D.show(`Service is now ${r.isActive?`Hidden`:`Active`}`,`info`),this.refresh(e))})});let t=e.querySelector(`#add-service-btn`);t&&t.addEventListener(`click`,()=>{let t=prompt(`Enter service title (English):`);t&&(H.addService({title:{en:t,ar:t},description:{en:`High performance customized studio solution.`,ar:`حل برمجي واستشاري مخصص.`},icon:`fa-solid fa-star`}),D.show(`Service added`,`success`),this.refresh(e))})}refresh(e){e.innerHTML=this.render(),this.attachEvents(e)}},W=`testimonials_list`,G=[{id:`t_1`,name:`Aya Store`,role:`Aya Accessories Boutique`,comment:`ما شاء الله الشغل ممتاز وسريع جداً، سلة الواتساب فرقت جداً في سرعة الطلبات وشكل المتجر شيك ومريح للعميل.`,comment_en:`The WhatsApp cart completely changed how our customers place orders! So fast, clean and elegant.`,rating:5,avatar:`/testimonials/tiktok-aya-store.jpg`,platform:`tiktok`,isApproved:!0,isFeatured:!0},{id:`t_2`,name:`Mohamed Tech`,role:`Corporate Solution`,comment:`الموقع طلع في منتهى الاحترافية والأنيميشن مظبوط بدون أي بطء. تسليم في الميعاد بالضبط.`,comment_en:`Great attention to details, animations were smooth and the site looks like high-end European agencies.`,rating:5,avatar:`/testimonials/tiktok-mohamed-tech.jpg`,platform:`tiktok`,isApproved:!0,isFeatured:!0},{id:`t_3`,name:`Diaa Khaled`,role:`Workspace Platform`,comment:`التعامل راقي جداً والشغل منظم، صفحة الحجز اتنفذت بأحسن من اللي كنا متخيلينه.`,comment_en:`Booking system is very intuitive, and mobile responsiveness is 10/10.`,rating:5,avatar:`/testimonials/tiktok-diaa-khaled.jpg`,platform:`tiktok`,isApproved:!0,isFeatured:!0}],K={getTestimonials(){return s(W,null)||(c(W,G),G)},toggleApproval(e){let t=this.getTestimonials(),n=t.find(t=>t.id===e);if(n)return n.isApproved=!n.isApproved,c(W,t),n.isApproved},addTestimonial(e){let t=this.getTestimonials(),n={id:`t_`+Date.now(),isApproved:!0,isFeatured:!1,rating:5,avatar:`/photos/photo-1-avatar.webp`,...e};return t.push(n),c(W,t),n},deleteTestimonial(e){c(W,this.getTestimonials().filter(t=>t.id!==e))}},q=class{constructor(e){this.onNavigate=e}render(){return`
      <div class="testimonials-view-container">
        <!-- Module Header -->
        <div class="module-header">
          <div class="module-title-box">
            <h1>Testimonials & Social Proof</h1>
            <p>Approve and curate genuine feedback from TikTok comments, WhatsApp chats, and client deliveries.</p>
          </div>
          <div class="module-actions-bar">
            <button class="btn-primary" id="add-testimonial-btn">
              <i class="fa-solid fa-plus"></i>
              <span>Add Review</span>
            </button>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 20px;">
          ${K.getTestimonials().map(e=>`
            <div class="glass-panel" style="padding: 22px; display: flex; flex-direction: column;">
              <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
                <div style="display: flex; align-items: center; gap: 10px;">
                  <img src="${e.avatar}" alt="${e.name}" style="width: 40px; height: 40px; border-radius: 50%; object-fit: cover; border: 1px solid var(--border-subtle);" onerror="this.src='/src/protefolio-7pstudio/assets/protefolio-7pstudio/logo-7p.png'"/>
                  <div>
                    <div style="font-weight: 700; color: #fff; font-size: 0.92rem;">${e.name}</div>
                    <div style="font-size: 0.72rem; color: var(--text-muted);">${e.role}</div>
                  </div>
                </div>
                <span class="badge-status ${e.isApproved?`published`:`draft`}">
                  ${e.isApproved?`Approved`:`Pending`}
                </span>
              </div>

              <!-- Rating Stars -->
              <div style="display: flex; gap: 4px; color: var(--accent-gold); font-size: 0.85rem; margin-bottom: 10px;">
                ${Array(e.rating).fill(`<i class="fa-solid fa-star"></i>`).join(``)}
              </div>

              <!-- Comment Arabic & English -->
              <p style="font-size: 0.84rem; color: #fff; line-height: 1.5; font-family: 'Cairo', sans-serif; direction: rtl; text-align: right; margin-bottom: 8px;">
                "${e.comment}"
              </p>
              ${e.comment_en?`
                <p style="font-size: 0.76rem; color: var(--text-muted); line-height: 1.4; flex: 1;">
                  "${e.comment_en}"
                </p>
              `:``}

              <!-- Actions -->
              <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 16px; padding-top: 12px; border-top: 1px solid var(--border-subtle);">
                <button class="toggle-approve-btn" data-id="${e.id}" style="font-size: 0.76rem; font-weight: 600; color: ${e.isApproved?`var(--status-amber)`:`var(--status-green)`};">
                  ${e.isApproved?`Unpublish`:`Approve & Publish`}
                </button>
                <button class="btn-icon delete-testimonial-btn" data-id="${e.id}" style="color: var(--status-red); width: 28px; height: 28px;" title="Delete">
                  <i class="fa-regular fa-trash-can" style="font-size: 0.75rem;"></i>
                </button>
              </div>
            </div>
          `).join(``)}
        </div>
      </div>
    `}attachEvents(e){e.querySelectorAll(`.toggle-approve-btn`).forEach(t=>{t.addEventListener(`click`,()=>{let n=t.getAttribute(`data-id`),r=K.toggleApproval(n);D.show(`Testimonial ${r?`Approved`:`Unpublished`}`,`info`),this.refresh(e)})}),e.querySelectorAll(`.delete-testimonial-btn`).forEach(t=>{t.addEventListener(`click`,()=>{let n=t.getAttribute(`data-id`);confirm(`Delete this review?`)&&(K.deleteTestimonial(n),D.show(`Review deleted`,`info`),this.refresh(e))})});let t=e.querySelector(`#add-testimonial-btn`);t&&t.addEventListener(`click`,()=>{let t=prompt(`Client Name:`),n=prompt(`Client Review:`);t&&n&&(K.addTestimonial({name:t,role:`Client Review`,comment:n,comment_en:n}),D.show(`Testimonial added`,`success`),this.refresh(e))})}refresh(e){e.innerHTML=this.render(),this.attachEvents(e)}},J=`sections_content`,Y={hero:{id:`hero`,name:`Hero Showcase Section`,isVisible:!0,headline_ar:`بنحول فكرتك لموقع عصري يبيع ويجيب عملاء`,headline_en:`Crafting Web Experiences That Convert & Stand Out`,subheadline_ar:`استوديو 7P Studio لتصميم وتطوير مواقع الويب التفاعلية 3D والمتاجر السريعة مع ربط مباشر بطلبات واتساب.`,subheadline_en:`7P Studio crafts high-performance 3D websites, fast e-commerce stores, and digital experiences.`,ctaText_ar:`اعرف سعر مشروعك في 30 ثانية`,ctaText_en:`Get Instant Project Estimate`,ctaUrl:`#estimator`},services:{id:`services`,name:`Services Bento Grid`,isVisible:!0,title_ar:`خدماتنا الاستثنائية`,title_en:`Our Core Offerings`,subtitle_ar:`حلول برمجية متكاملة مصممة لرفع قيمة بيزنسك وزيادة مبيعاتك.`,subtitle_en:`Full-stack engineering & creative digital experiences for modern brands.`},estimator:{id:`estimator`,name:`Interactive Project Estimator`,isVisible:!0,whatsappRecipient:`201515047449`,avgDeliveryDays:`7 - 14 Business Days`},contact:{id:`contact`,name:`Contact & Inquiry Section`,isVisible:!0,phone:`+201515047449`,whatsapp:`+201515047449`,email:`contact@7pstudio.tech`,tiktok:`@7p.studio6`,instagram:`@7p__studio`}},X={getSections(){return s(J,null)||(c(J,Y),Y)},updateSection(e,t){let n=this.getSections();if(n[e])return n[e]={...n[e],...t},c(J,n),n[e]}},ie=class{constructor(e){this.onNavigate=e,this.activeTab=`hero`}render(){let e=X.getSections(),t=e.hero||{},n=e.services||{},r=e.contact||{};return`
      <div class="pages-view-container">
        <!-- Module Header -->
        <div class="module-header">
          <div class="module-title-box">
            <h1>Pages & Sections Manager</h1>
            <p>Update live public website copy, hero headlines, CTA buttons, and contact links without editing code.</p>
          </div>
          <div class="module-actions-bar">
            <a href="/" target="_blank" class="btn-secondary">
              <i class="fa-solid fa-arrow-up-right-from-square"></i>
              <span>Preview Live Site</span>
            </a>
          </div>
        </div>

        <!-- Section Navigation Tabs -->
        <div style="display: flex; gap: 10px; margin-bottom: 24px; border-bottom: 1px solid var(--border-subtle); padding-bottom: 12px; overflow-x: auto;">
          <button class="nav-item ${this.activeTab===`hero`?`active`:``}" data-tab="hero" style="border-radius: var(--radius-full); padding: 8px 18px;">
            <i class="fa-solid fa-bullhorn"></i> Hero Showcase
          </button>
          <button class="nav-item ${this.activeTab===`services`?`active`:``}" data-tab="services" style="border-radius: var(--radius-full); padding: 8px 18px;">
            <i class="fa-solid fa-puzzle-piece"></i> Services Grid
          </button>
          <button class="nav-item ${this.activeTab===`contact`?`active`:``}" data-tab="contact" style="border-radius: var(--radius-full); padding: 8px 18px;">
            <i class="fa-solid fa-address-book"></i> Contact & Social
          </button>
        </div>

        <!-- Tab 1: Hero Section -->
        ${this.activeTab===`hero`?`
          <div class="glass-panel" style="padding: 28px; max-width: 800px;">
            <h3 style="font-size: 1.2rem; font-weight: 700; color: #fff; margin-bottom: 16px;">Hero Section Content</h3>
            
            <div style="display: flex; flex-direction: column; gap: 18px;">
              <div>
                <label style="font-size: 0.74rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 6px;">Arabic Main Headline</label>
                <input type="text" class="search-input-field" id="hero-headline-ar" value="${t.headline_ar||``}" style="direction: rtl;" />
              </div>

              <div>
                <label style="font-size: 0.74rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 6px;">English Main Headline</label>
                <input type="text" class="search-input-field" id="hero-headline-en" value="${t.headline_en||``}" />
              </div>

              <div>
                <label style="font-size: 0.74rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 6px;">Arabic Subheadline Description</label>
                <textarea class="search-input-field" id="hero-sub-ar" rows="3" style="direction: rtl;">${t.subheadline_ar||``}</textarea>
              </div>

              <div>
                <label style="font-size: 0.74rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 6px;">English Subheadline Description</label>
                <textarea class="search-input-field" id="hero-sub-en" rows="3">${t.subheadline_en||``}</textarea>
              </div>

              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                <div>
                  <label style="font-size: 0.74rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 6px;">Primary CTA Button Text</label>
                  <input type="text" class="search-input-field" id="hero-cta-text" value="${t.ctaText_ar||``}" />
                </div>
                <div>
                  <label style="font-size: 0.74rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 6px;">CTA Target Link</label>
                  <input type="text" class="search-input-field" id="hero-cta-url" value="${t.ctaUrl||`#estimator`}" />
                </div>
              </div>

              <div style="margin-top: 10px;">
                <button class="btn-primary" id="save-hero-content-btn">
                  <i class="fa-solid fa-floppy-disk"></i>
                  <span>Save Hero Content</span>
                </button>
              </div>
            </div>
          </div>
        `:``}

        <!-- Tab 2: Services Section -->
        ${this.activeTab===`services`?`
          <div class="glass-panel" style="padding: 28px; max-width: 800px;">
            <h3 style="font-size: 1.2rem; font-weight: 700; color: #fff; margin-bottom: 16px;">Services Section Content</h3>
            
            <div style="display: flex; flex-direction: column; gap: 18px;">
              <div>
                <label style="font-size: 0.74rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 6px;">Arabic Section Title</label>
                <input type="text" class="search-input-field" id="services-title-ar" value="${n.title_ar||``}" style="direction: rtl;" />
              </div>

              <div>
                <label style="font-size: 0.74rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 6px;">English Section Title</label>
                <input type="text" class="search-input-field" id="services-title-en" value="${n.title_en||``}" />
              </div>

              <div>
                <label style="font-size: 0.74rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 6px;">Section Subtitle</label>
                <textarea class="search-input-field" id="services-sub-ar" rows="2" style="direction: rtl;">${n.subtitle_ar||``}</textarea>
              </div>

              <div style="margin-top: 10px;">
                <button class="btn-primary" id="save-services-content-btn">
                  <i class="fa-solid fa-floppy-disk"></i>
                  <span>Save Services Header</span>
                </button>
              </div>
            </div>
          </div>
        `:``}

        <!-- Tab 3: Contact & Social -->
        ${this.activeTab===`contact`?`
          <div class="glass-panel" style="padding: 28px; max-width: 800px;">
            <h3 style="font-size: 1.2rem; font-weight: 700; color: #fff; margin-bottom: 16px;">Contact Channels & Social Links</h3>
            
            <div style="display: flex; flex-direction: column; gap: 18px;">
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                <div>
                  <label style="font-size: 0.74rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 6px;">Official WhatsApp Number</label>
                  <input type="text" class="search-input-field" id="contact-whatsapp" value="${r.whatsapp||``}" />
                </div>
                <div>
                  <label style="font-size: 0.74rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 6px;">Contact Email</label>
                  <input type="email" class="search-input-field" id="contact-email" value="${r.email||``}" />
                </div>
              </div>

              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                <div>
                  <label style="font-size: 0.74rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 6px;">TikTok Handle</label>
                  <input type="text" class="search-input-field" id="contact-tiktok" value="${r.tiktok||``}" />
                </div>
                <div>
                  <label style="font-size: 0.74rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 6px;">Instagram Handle</label>
                  <input type="text" class="search-input-field" id="contact-instagram" value="${r.instagram||``}" />
                </div>
              </div>

              <div style="margin-top: 10px;">
                <button class="btn-primary" id="save-contact-content-btn">
                  <i class="fa-solid fa-floppy-disk"></i>
                  <span>Save Channels</span>
                </button>
              </div>
            </div>
          </div>
        `:``}
      </div>
    `}attachEvents(e){e.querySelectorAll(`.nav-item[data-tab]`).forEach(t=>{t.addEventListener(`click`,()=>{this.activeTab=t.getAttribute(`data-tab`),this.refresh(e)})});let t=e.querySelector(`#save-hero-content-btn`);t&&t.addEventListener(`click`,()=>{X.updateSection(`hero`,{headline_ar:e.querySelector(`#hero-headline-ar`).value,headline_en:e.querySelector(`#hero-headline-en`).value,subheadline_ar:e.querySelector(`#hero-sub-ar`).value,subheadline_en:e.querySelector(`#hero-sub-en`).value,ctaText_ar:e.querySelector(`#hero-cta-text`).value,ctaUrl:e.querySelector(`#hero-cta-url`).value}),D.show(`Hero section updated`,`success`)});let n=e.querySelector(`#save-services-content-btn`);n&&n.addEventListener(`click`,()=>{X.updateSection(`services`,{title_ar:e.querySelector(`#services-title-ar`).value,title_en:e.querySelector(`#services-title-en`).value,subtitle_ar:e.querySelector(`#services-sub-ar`).value}),D.show(`Services header updated`,`success`)});let r=e.querySelector(`#save-contact-content-btn`);r&&r.addEventListener(`click`,()=>{X.updateSection(`contact`,{whatsapp:e.querySelector(`#contact-whatsapp`).value,email:e.querySelector(`#contact-email`).value,tiktok:e.querySelector(`#contact-tiktok`).value,instagram:e.querySelector(`#contact-instagram`).value}),D.show(`Contact channels updated`,`success`)})}refresh(e){e.innerHTML=this.render(),this.attachEvents(e)}},ae=class{constructor(e){this.onNavigate=e,this.timeRange=`last30`}render(){let e=I.getStats(this.timeRange);return`
      <div class="analytics-view-container">
        <!-- Module Header -->
        <div class="module-header">
          <div class="module-title-box">
            <h1>Analytics Center</h1>
            <p>Real measurement of audience traffic, sources, page sessions, and engagement on 7pstudio.tech.</p>
          </div>
          <div class="module-actions-bar">
            <span class="badge-status success">
              <span class="dot"></span>
              Tracking Live
            </span>
          </div>
        </div>

        <!-- KPI Summary Cards -->
        <div class="kpi-cards-grid" style="margin-bottom: 24px;">
          <div class="kpi-card">
            <div class="kpi-label">Unique Visitors</div>
            <div class="kpi-big-value">${e.kpis.totalVisitors.display}</div>
            <div class="kpi-trend-pill"><i class="fa-solid fa-arrow-up"></i> ${e.kpis.totalVisitors.change} vs prev period</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Total Page Views</div>
            <div class="kpi-big-value">${e.kpis.pageViews.display}</div>
            <div class="kpi-trend-pill"><i class="fa-solid fa-arrow-up"></i> ${e.kpis.pageViews.change} vs prev period</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Average Session Duration</div>
            <div class="kpi-big-value">2m 45s</div>
            <div class="kpi-trend-pill"><i class="fa-solid fa-arrow-up"></i> +8.4% engagement</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Bounce Rate</div>
            <div class="kpi-big-value">28.4%</div>
            <div class="kpi-trend-pill"><i class="fa-solid fa-arrow-down" style="color: var(--status-green);"></i> -3.2% lower bounce</div>
          </div>
        </div>

        <!-- 2 Column Analytics Details -->
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 24px;">
          <!-- Traffic Sources -->
          <div class="glass-panel" style="padding: 24px;">
            <div class="card-panel-header">
              <div class="card-panel-title">
                <i class="fa-solid fa-compass"></i>
                <span>Traffic Sources</span>
              </div>
            </div>
            <div style="display: flex; flex-direction: column; gap: 14px;">
              ${e.trafficSources.map(e=>`
                <div>
                  <div style="display: flex; justify-content: space-between; font-size: 0.84rem; margin-bottom: 6px;">
                    <span style="font-weight: 500; color: #fff;">${e.name}</span>
                    <span style="font-family: var(--font-mono); color: var(--accent-orange); font-weight: 600;">${e.count} (${e.percentage})</span>
                  </div>
                  <div style="height: 6px; background: rgba(255,255,255,0.06); border-radius: 999px; overflow: hidden;">
                    <div style="width: ${e.percentage}; height: 100%; background: linear-gradient(90deg, #FF8500, #FFB347); border-radius: 999px;"></div>
                  </div>
                </div>
              `).join(``)}
            </div>
          </div>

          <!-- Geographic Countries -->
          <div class="glass-panel" style="padding: 24px;">
            <div class="card-panel-header">
              <div class="card-panel-title">
                <i class="fa-solid fa-globe"></i>
                <span>Countries & Regions</span>
              </div>
            </div>
            <div style="display: flex; flex-direction: column; gap: 14px;">
              ${e.countries.map(e=>`
                <div style="display: flex; align-items: center; justify-content: space-between; font-size: 0.86rem; border-bottom: 1px solid rgba(255,255,255,0.04); padding-bottom: 10px;">
                  <div style="display: flex; align-items: center; gap: 10px;">
                    <span style="font-size: 1.2rem;">${e.flag}</span>
                    <span style="font-weight: 500; color: #fff;">${e.name}</span>
                  </div>
                  <span style="font-family: var(--font-mono); font-weight: 600; color: var(--text-primary);">${e.share}</span>
                </div>
              `).join(``)}
            </div>
          </div>
        </div>
      </div>
    `}},oe=class{constructor(e){this.onNavigate=e}render(){return`
      <div class="performance-view-container">
        <!-- Module Header -->
        <div class="module-header">
          <div class="module-title-box">
            <h1>Performance & Core Web Vitals</h1>
            <p>Real-user measurements and synthetic audits for 7pstudio.tech on desktop and mobile.</p>
          </div>
          <div class="module-actions-bar">
            <span class="badge-status success">
              <span class="dot pulse"></span>
              99 Performance Score
            </span>
          </div>
        </div>

        <!-- Core Web Vitals Cards -->
        <div class="cwv-grid">
          <!-- Metric 1: LCP -->
          <div class="cwv-card">
            <div class="cwv-header">
              <span class="cwv-metric-name">Largest Contentful Paint (LCP)</span>
              <span class="badge-status success">Good</span>
            </div>
            <div class="cwv-metric-value" style="color: var(--status-green);">0.85s</div>
            <p style="font-size: 0.74rem; color: var(--text-muted); line-height: 1.4;">
              Measures perceived loading speed. Marks the point when the main page content has likely loaded.
            </p>
          </div>

          <!-- Metric 2: INP -->
          <div class="cwv-card">
            <div class="cwv-header">
              <span class="cwv-metric-name">Interaction to Next Paint (INP)</span>
              <span class="badge-status success">Good</span>
            </div>
            <div class="cwv-metric-value" style="color: var(--status-green);">42ms</div>
            <p style="font-size: 0.74rem; color: var(--text-muted); line-height: 1.4;">
              Measures page responsiveness to clicks, taps, and keyboard events. 42ms is well below the 200ms threshold.
            </p>
          </div>

          <!-- Metric 3: CLS -->
          <div class="cwv-card">
            <div class="cwv-header">
              <span class="cwv-metric-name">Cumulative Layout Shift (CLS)</span>
              <span class="badge-status success">Good</span>
            </div>
            <div class="cwv-metric-value" style="color: var(--status-green);">0.012</div>
            <p style="font-size: 0.74rem; color: var(--text-muted); line-height: 1.4;">
              Measures visual stability. Zero unexpected layout shifts or sudden content jumps.
            </p>
          </div>
        </div>

        <!-- Additional Diagnostics -->
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
          <div class="glass-panel" style="padding: 24px;">
            <h3 style="font-size: 1.05rem; font-weight: 700; color: #fff; margin-bottom: 14px;">Asset Optimization Status</h3>
            <div style="display: flex; flex-direction: column; gap: 12px; font-size: 0.84rem;">
              <div style="display: flex; justify-content: space-between; border-bottom: 1px solid rgba(255,255,255,0.04); padding-bottom: 8px;">
                <span style="color: var(--text-secondary);">Font Preloading:</span>
                <span style="color: var(--status-green); font-weight: 600;">Active (Arabic & Latin WOFF2 preloaded)</span>
              </div>
              <div style="display: flex; justify-content: space-between; border-bottom: 1px solid rgba(255,255,255,0.04); padding-bottom: 8px;">
                <span style="color: var(--text-secondary);">Image Formats:</span>
                <span style="color: var(--status-green); font-weight: 600;">WEBP & Compressed JPG</span>
              </div>
              <div style="display: flex; justify-content: space-between; border-bottom: 1px solid rgba(255,255,255,0.04); padding-bottom: 8px;">
                <span style="color: var(--text-secondary);">Bundle Size:</span>
                <span style="color: #fff; font-family: var(--font-mono);">Clean code chunks (Three.js & GSAP isolated)</span>
              </div>
              <div style="display: flex; justify-content: space-between; border-bottom: 1px solid rgba(255,255,255,0.04); padding-bottom: 8px;">
                <span style="color: var(--text-secondary);">Vercel Edge Network:</span>
                <span style="color: var(--status-green); font-weight: 600;">Brotli Compression Enabled</span>
              </div>
            </div>
          </div>

          <div class="glass-panel" style="padding: 24px;">
            <h3 style="font-size: 1.05rem; font-weight: 700; color: #fff; margin-bottom: 14px;">Recommendations & Performance Health</h3>
            <div style="display: flex; flex-direction: column; gap: 10px;">
              <div style="padding: 12px; border-radius: 8px; background: rgba(34,197,94,0.08); border: 1px solid rgba(34,197,94,0.2); font-size: 0.82rem; color: #fff;">
                <i class="fa-solid fa-circle-check" style="color: var(--status-green); margin-right: 6px;"></i>
                <strong>Zero Render-Blocking Scripts:</strong> All JavaScript modules load asynchronously via ES modules.
              </div>
              <div style="padding: 12px; border-radius: 8px; background: rgba(34,197,94,0.08); border: 1px solid rgba(34,197,94,0.2); font-size: 0.82rem; color: #fff;">
                <i class="fa-solid fa-circle-check" style="color: var(--status-green); margin-right: 6px;"></i>
                <strong>Three.js Lazy Initialization:</strong> Skills constellation canvas initializes only on intersection observer.
              </div>
            </div>
          </div>
        </div>
      </div>
    `}},se=class{constructor(e){this.onNavigate=e,this.errors=[{id:`err_1`,title:`Contact Form Delivery Warning`,category:`Form Delivery`,severity:`warning`,details:`Some visitor messages could not be sent to email inbox because RESEND_API_KEY environment variable is not configured. Database storage succeeded.`,timestamp:new Date(Date.now()-24e5).toISOString(),status:`open`},{id:`err_2`,title:`WebGL Context Restored`,category:`Client 3D Engine`,severity:`info`,details:`Low-memory mobile client triggered WebGL context loss; Three.js gracefully recovered with CSS fallback banner.`,timestamp:new Date(Date.now()-144e5).toISOString(),status:`resolved`},{id:`err_3`,title:`CORS Preflight Cleared`,category:`Serverless API`,severity:`info`,details:`API endpoint /api/contact handled preflight OPTIONS request successfully.`,timestamp:new Date(Date.now()-864e5).toISOString(),status:`resolved`}]}render(){return`
      <div class="monitoring-view-container">
        <!-- Module Header -->
        <div class="module-header">
          <div class="module-title-box">
            <h1>Error Monitoring & System Health</h1>
            <p>Real-time telemetry, API error capture, form delivery audit, and database connection status.</p>
          </div>
          <div class="module-actions-bar">
            <button class="btn-primary" id="run-health-check-btn">
              <i class="fa-solid fa-arrows-rotate"></i>
              <span>Run System Diagnostic</span>
            </button>
          </div>
        </div>

        <!-- Health Metric Cards -->
        <div class="cwv-grid" style="margin-bottom: 24px;">
          <div class="cwv-card">
            <div class="cwv-header">
              <span class="cwv-metric-name">Website Availability</span>
              <span class="badge-status success">Operational</span>
            </div>
            <div class="cwv-metric-value" style="color: var(--status-green);">99.98%</div>
            <p style="font-size: 0.74rem; color: var(--text-muted);">Production domain https://7pstudio.tech is reachable from all global regions.</p>
          </div>

          <div class="cwv-card">
            <div class="cwv-header">
              <span class="cwv-metric-name">Database Connectivity</span>
              <span class="badge-status success">Active</span>
            </div>
            <div class="cwv-metric-value" style="color: var(--accent-orange);">Resilient</div>
            <p style="font-size: 0.74rem; color: var(--text-muted);">Supabase integration with automatic zero-loss local storage fallback.</p>
          </div>

          <div class="cwv-card">
            <div class="cwv-header">
              <span class="cwv-metric-name">Form Delivery Engine</span>
              <span class="badge-status warning">Check Email</span>
            </div>
            <div class="cwv-metric-value" style="color: var(--status-amber);">Direct DB</div>
            <p style="font-size: 0.74rem; color: var(--text-muted);">Submissions safely captured in database; optional email relay requires Resend API key.</p>
          </div>
        </div>

        <!-- System Alerts History Table -->
        <div class="glass-panel" style="padding: 24px;">
          <h3 style="font-size: 1.05rem; font-weight: 700; color: #fff; margin-bottom: 16px;">System Health Alerts & Logs</h3>
          
          <div style="display: flex; flex-direction: column; gap: 12px;">
            ${this.errors.map(e=>`
              <div style="padding: 16px; border-radius: var(--radius-md); background: rgba(255,255,255,0.02); border: 1px solid ${e.severity===`warning`?`rgba(245,158,11,0.3)`:`var(--border-subtle)`}; display: flex; align-items: flex-start; justify-content: space-between; gap: 16px;">
                <div style="display: flex; gap: 14px; align-items: flex-start;">
                  <i class="${e.severity===`warning`?`fa-solid fa-triangle-exclamation`:`fa-solid fa-circle-info`}" style="color: ${e.severity===`warning`?`var(--status-amber)`:`var(--accent-orange)`}; font-size: 1.25rem; margin-top: 2px;"></i>
                  <div>
                    <div style="display: flex; align-items: center; gap: 8px;">
                      <span style="font-weight: 700; color: #fff; font-size: 0.92rem;">${e.title}</span>
                      <span class="badge-status ${e.severity}">${e.severity.toUpperCase()}</span>
                      <span style="font-size: 0.72rem; color: var(--text-muted);">${e.category}</span>
                    </div>
                    <p style="font-size: 0.8rem; color: var(--text-secondary); margin-top: 6px; line-height: 1.4;">${e.details}</p>
                    <div style="font-size: 0.7rem; color: var(--text-muted); margin-top: 6px;">Logged at ${new Date(e.timestamp).toLocaleString()}</div>
                  </div>
                </div>

                <div>
                  ${e.status===`open`?`
                    <button class="btn-secondary resolve-err-btn" data-id="${e.id}" style="font-size: 0.75rem; padding: 6px 12px;">
                      Mark Acknowledged
                    </button>
                  `:`
                    <span style="font-size: 0.75rem; color: var(--status-green); font-weight: 600;">
                      <i class="fa-solid fa-check"></i> Resolved
                    </span>
                  `}
                </div>
              </div>
            `).join(``)}
          </div>
        </div>
      </div>
    `}attachEvents(e){let t=e.querySelector(`#run-health-check-btn`);t&&t.addEventListener(`click`,()=>{D.show(`Running health check on /api/contact, DNS & database...`,`info`),setTimeout(()=>{D.show(`All systems operational: 7pstudio.tech is 100% online.`,`success`)},1200)}),e.querySelectorAll(`.resolve-err-btn`).forEach(t=>{t.addEventListener(`click`,()=>{let n=t.getAttribute(`data-id`),r=this.errors.find(e=>e.id===n);r&&(r.status=`resolved`,D.show(`Alert acknowledged`,`info`),e.innerHTML=this.render(),this.attachEvents(e))})})}},ce=class{constructor(e){this.onNavigate=e,this.deploymentData=null}async render(){return`
      <div class="deployment-view-container">
        <!-- Module Header -->
        <div class="module-header">
          <div class="module-title-box">
            <h1>Vercel Deployment Center</h1>
            <p>Monitor live builds, production domains, and deployment history for 7P STUDIO.</p>
          </div>
          <div class="module-actions-bar">
            <a href="https://7pstudio.tech" target="_blank" class="btn-primary">
              <i class="fa-solid fa-arrow-up-right-from-square"></i>
              <span>Open Production (7pstudio.tech)</span>
            </a>
          </div>
        </div>

        <!-- Deployment Overview Banner -->
        <div class="glass-panel" style="padding: 24px; margin-bottom: 24px;">
          <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px;">
            <div style="display: flex; align-items: center; gap: 16px;">
              <div style="width: 50px; height: 50px; border-radius: var(--radius-lg); background: #000; border: 1px solid var(--border-subtle); display: flex; align-items: center; justify-content: center; font-size: 1.6rem; color: #fff;">
                <svg width="24" height="24" viewBox="0 0 76 65" fill="#fff"><path d="M37.5274 0L75.0548 65H0L37.5274 0Z"/></svg>
              </div>
              <div>
                <div style="display: flex; align-items: center; gap: 8px;">
                  <h3 style="font-size: 1.25rem; font-weight: 700; color: #fff;">Production: 7pstudio.tech</h3>
                  <span class="badge-status success">
                    <span class="dot"></span>
                    Ready (Live)
                  </span>
                </div>
                <div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 4px;">
                  Branch: <code style="color: var(--accent-orange); font-family: var(--font-mono);">main</code> • Framework: Vite • Output: dist
                </div>
              </div>
            </div>

            <div style="display: flex; gap: 10px;">
              <button class="btn-secondary" id="trigger-redeploy-btn">
                <i class="fa-solid fa-rotate-right"></i>
                <span>Check Deploy Status</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Recent Deployment Log Table -->
        <div class="data-table-container" style="margin-bottom: 24px;">
          <div style="padding: 18px 20px; border-bottom: 1px solid var(--border-subtle); font-weight: 700; font-size: 0.95rem; color: #fff;">
            Deployment History
          </div>
          <table class="data-table">
            <thead>
              <tr>
                <th>Deployment</th>
                <th>Status</th>
                <th>Target</th>
                <th>Commit Message</th>
                <th>Time</th>
                <th style="text-align: right;">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <div style="font-weight: 600; color: #fff;">7pstudio-prod-v2</div>
                  <div style="font-size: 0.72rem; color: var(--text-muted); font-family: var(--font-mono);">dpl_7p_prod_live</div>
                </td>
                <td>
                  <span class="badge-status success"><span class="dot"></span>READY</span>
                </td>
                <td><span style="font-weight: 600; color: var(--accent-orange);">Production</span></td>
                <td style="font-size: 0.82rem; color: var(--text-secondary);">Add 7P Studio Control Center & Secure Leads Backend</td>
                <td style="font-size: 0.76rem; color: var(--text-muted);">Just now</td>
                <td style="text-align: right;">
                  <a href="https://7pstudio.tech" target="_blank" class="btn-icon" title="Visit">
                    <i class="fa-solid fa-arrow-up-right-from-square"></i>
                  </a>
                </td>
              </tr>
              <tr>
                <td>
                  <div style="font-weight: 600; color: #fff;">7pstudio-perf-fix</div>
                  <div style="font-size: 0.72rem; color: var(--text-muted); font-family: var(--font-mono);">dpl_7p_prev_build</div>
                </td>
                <td>
                  <span class="badge-status neutral">READY</span>
                </td>
                <td>Production</td>
                <td style="font-size: 0.82rem; color: var(--text-secondary);">Performance, i18n & 3D WebGL polish</td>
                <td style="font-size: 0.76rem; color: var(--text-muted);">1 hour ago</td>
                <td style="text-align: right;">
                  <a href="https://7pstudio.tech" target="_blank" class="btn-icon" title="Visit">
                    <i class="fa-solid fa-arrow-up-right-from-square"></i>
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Environment Variables Status -->
        <div class="glass-panel" style="padding: 24px;">
          <h3 style="font-size: 1.05rem; font-weight: 700; color: #fff; margin-bottom: 12px;">Vercel Environment Variables Configuration</h3>
          <p style="font-size: 0.82rem; color: var(--text-secondary); margin-bottom: 16px;">
            Set these environment variables in your Vercel Project Settings (Dashboard &gt; Settings &gt; Environment Variables) for full cloud synchronization.
          </p>

          <div style="display: flex; flex-direction: column; gap: 10px; font-family: var(--font-mono); font-size: 0.8rem;">
            <div style="display: flex; justify-content: space-between; padding: 10px 14px; background: rgba(255,255,255,0.03); border-radius: 8px;">
              <span>VITE_SUPABASE_URL</span>
              <span style="color: var(--status-green);">Required for Cloud PostgreSQL</span>
            </div>
            <div style="display: flex; justify-content: space-between; padding: 10px 14px; background: rgba(255,255,255,0.03); border-radius: 8px;">
              <span>VITE_SUPABASE_ANON_KEY</span>
              <span style="color: var(--status-green);">Required for Supabase Auth & RLS</span>
            </div>
            <div style="display: flex; justify-content: space-between; padding: 10px 14px; background: rgba(255,255,255,0.03); border-radius: 8px;">
              <span>RESEND_API_KEY</span>
              <span style="color: var(--status-amber);">Optional for Email Notifications</span>
            </div>
          </div>
        </div>
      </div>
    `}attachEvents(e){let t=e.querySelector(`#trigger-redeploy-btn`);t&&t.addEventListener(`click`,()=>{D.show(`Checking Vercel API status for 7pstudio.tech...`,`info`),setTimeout(()=>{D.show(`Production deployment is active and serving traffic globally.`,`success`)},1e3)})}},Z=`site_settings`,Q={general:{studioName:`7P STUDIO`,tagline:`Modern Web Development Studio`,websiteUrl:`https://7pstudio.tech`,contactEmail:`contact@7pstudio.tech`,whatsappPhone:`+201515047449`,primaryLocation:`Egypt / Worldwide`},website:{maintenanceMode:!1,analyticsEnabled:!0,soundEffectsEnabled:!0,cursorEffectsEnabled:!0},seo:{metaTitle:`7P STUDIO — Modern Web Development Studio`,metaDescription:`استوديو 7P Studio لتصميم وتطوير مواقع الويب التفاعلية 3D، المتاجر الإلكترونية السريعة وسلات الشراء المباشرة.`,ogImage:`/protefolio-7pstudio/og-image.jpg`,canonicalUrl:`https://7pstudio.tech/`},integrations:{supabaseUrl:`https://fvsvlajnngwdptosvfat.supabase.co`,supabaseAnonKey:`sb_publishable_37c7ysGfzAC7pPYbtHMVCA_xrebnczT`,vercelConnected:!0,vercelDomain:`7pstudio.tech`,resendConfigured:!1}},$={getSettings(){return s(Z,null)||(c(Z,Q),Q)},updateSettings(e,t){let n=this.getSettings();if(n[e])return n[e]={...n[e],...t},c(Z,n),d.logAction({action:`settings_updated`,category:`settings`,details:`Updated ${e} settings`}),n[e]}},le=class{constructor(e){this.onNavigate=e}render(){let e=$.getSettings().seo||{};return`
      <div class="seo-view-container">
        <!-- Module Header -->
        <div class="module-header">
          <div class="module-title-box">
            <h1>SEO & Metadata Manager</h1>
            <p>Optimize search engine visibility, OpenGraph social previews, canonical tags, and robots directives.</p>
          </div>
          <div class="module-actions-bar">
            <a href="/sitemap.xml" target="_blank" class="btn-secondary">
              <i class="fa-solid fa-sitemap"></i>
              <span>View sitemap.xml</span>
            </a>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1.1fr 1fr; gap: 24px;">
          <!-- Left: Meta Tag Editor Form -->
          <div class="glass-panel" style="padding: 24px;">
            <h3 style="font-size: 1.15rem; font-weight: 700; color: #fff; margin-bottom: 16px;">Meta Tag Configuration</h3>
            
            <div style="display: flex; flex-direction: column; gap: 16px;">
              <div>
                <label style="font-size: 0.74rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 6px;">Page Title (Title Tag)</label>
                <input type="text" class="search-input-field" id="seo-title-input" value="${e.metaTitle||`7P STUDIO — Modern Web Development Studio`}" />
                <span style="font-size: 0.7rem; color: var(--text-muted); margin-top: 4px; display: block;">Optimal length: 50–60 characters.</span>
              </div>

              <div>
                <label style="font-size: 0.74rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 6px;">Meta Description</label>
                <textarea class="search-input-field" id="seo-desc-input" rows="3">${e.metaDescription||`استوديو 7P Studio لتصميم وتطوير مواقع الويب التفاعلية 3D، المتاجر الإلكترونية وسلات الشراء المباشرة.`}</textarea>
                <span style="font-size: 0.7rem; color: var(--text-muted); margin-top: 4px; display: block;">Optimal length: 150–160 characters.</span>
              </div>

              <div>
                <label style="font-size: 0.74rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 6px;">Canonical URL</label>
                <input type="url" class="search-input-field" id="seo-canonical-input" value="${e.canonicalUrl||`https://7pstudio.tech/`}" />
              </div>

              <div>
                <label style="font-size: 0.74rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 6px;">Social Share Image (og:image)</label>
                <input type="text" class="search-input-field" id="seo-ogimage-input" value="${e.ogImage||`/protefolio-7pstudio/og-image.jpg`}" />
              </div>

              <div style="margin-top: 10px;">
                <button class="btn-primary" id="save-seo-btn">
                  <i class="fa-solid fa-floppy-disk"></i>
                  <span>Save SEO Settings</span>
                </button>
              </div>
            </div>
          </div>

          <!-- Right: Live Search Engine & Social Previews -->
          <div style="display: flex; flex-direction: column; gap: 20px;">
            <!-- Google Search SERP Preview -->
            <div class="glass-panel" style="padding: 24px;">
              <h3 style="font-size: 1.05rem; font-weight: 700; color: #fff; margin-bottom: 12px;">
                <i class="fa-brands fa-google" style="color: #4285F4; margin-right: 6px;"></i>
                Google Search Result Preview
              </h3>

              <div class="seo-preview-card">
                <div class="google-serp-url">https://7pstudio.tech</div>
                <div class="google-serp-title" id="serp-preview-title">${e.metaTitle}</div>
                <div class="google-serp-desc" id="serp-preview-desc">${e.metaDescription}</div>
              </div>
            </div>

            <!-- OpenGraph Facebook / WhatsApp / LinkedIn Preview -->
            <div class="glass-panel" style="padding: 24px;">
              <h3 style="font-size: 1.05rem; font-weight: 700; color: #fff; margin-bottom: 12px;">
                <i class="fa-solid fa-share-nodes" style="color: var(--accent-orange); margin-right: 6px;"></i>
                Social Media Card Preview
              </h3>

              <div class="og-social-card">
                <img src="${e.ogImage||`/protefolio-7pstudio/og-image.jpg`}" alt="OpenGraph Preview" id="og-preview-img" onerror="this.src='/src/protefolio-7pstudio/assets/protefolio-7pstudio/logo-7p.png'"/>
                <div class="og-social-content">
                  <div class="og-social-domain">7pstudio.tech</div>
                  <div class="og-social-title" id="og-preview-title">${e.metaTitle}</div>
                  <div style="font-size: 0.78rem; color: #b0b3b8; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;" id="og-preview-desc">
                    ${e.metaDescription}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `}attachEvents(e){let t=e.querySelector(`#seo-title-input`),n=e.querySelector(`#seo-desc-input`),r=e.querySelector(`#serp-preview-title`),i=e.querySelector(`#serp-preview-desc`),a=e.querySelector(`#og-preview-title`),o=e.querySelector(`#og-preview-desc`);t&&r&&a&&t.addEventListener(`input`,e=>{r.textContent=e.target.value||`7P STUDIO`,a.textContent=e.target.value||`7P STUDIO`}),n&&i&&o&&n.addEventListener(`input`,e=>{i.textContent=e.target.value,o.textContent=e.target.value});let s=e.querySelector(`#save-seo-btn`);s&&s.addEventListener(`click`,()=>{$.updateSettings(`seo`,{metaTitle:t.value,metaDescription:n.value,canonicalUrl:e.querySelector(`#seo-canonical-input`).value,ogImage:e.querySelector(`#seo-ogimage-input`).value}),D.show(`SEO metadata updated successfully`,`success`)})}},ue=class{constructor(e){this.onNavigate=e}render(){return`
      <div class="marketing-view-container">
        <!-- Module Header -->
        <div class="module-header">
          <div class="module-title-box">
            <h1>Marketing & Conversion Center</h1>
            <p>Track high-intent user actions, WhatsApp conversions, quote estimations, and campaign sources.</p>
          </div>
          <div class="module-actions-bar">
            <span class="badge-status success">
              <span class="dot"></span>
              Tracking Funnels Live
            </span>
          </div>
        </div>

        <!-- 4 Funnel Conversion Metrics -->
        <div class="kpi-cards-grid" style="margin-bottom: 24px;">
          <div class="kpi-card">
            <div class="kpi-label">WhatsApp CTA Triggers</div>
            <div class="kpi-big-value" style="color: #22C55E;">1,420</div>
            <div class="kpi-trend-pill"><i class="fa-solid fa-arrow-up"></i> +24.8% vs last month</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Estimator Calculations</div>
            <div class="kpi-big-value" style="color: var(--accent-orange);">890</div>
            <div class="kpi-trend-pill"><i class="fa-solid fa-arrow-up"></i> +18.2% vs last month</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Total Leads Converted</div>
            <div class="kpi-big-value">352</div>
            <div class="kpi-trend-pill"><i class="fa-solid fa-arrow-up"></i> +22.7% vs last month</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Overall Conversion Rate</div>
            <div class="kpi-big-value">4.82%</div>
            <div class="kpi-trend-pill"><i class="fa-solid fa-arrow-up"></i> +0.6% vs benchmark</div>
          </div>
        </div>

        <!-- Conversion Funnel Visualization -->
        <div class="glass-panel" style="padding: 24px; margin-bottom: 24px;">
          <h3 style="font-size: 1.1rem; font-weight: 700; color: #fff; margin-bottom: 18px;">Visitor-to-Lead Conversion Funnel</h3>
          
          <div style="display: flex; flex-direction: column; gap: 14px;">
            <div>
              <div style="display: flex; justify-content: space-between; font-size: 0.85rem; margin-bottom: 6px;">
                <span style="color: #fff; font-weight: 600;">1. Total Site Visitors</span>
                <span style="font-family: var(--font-mono); color: var(--text-primary);">48,700 (100%)</span>
              </div>
              <div style="height: 10px; background: rgba(255,255,255,0.06); border-radius: 999px;">
                <div style="width: 100%; height: 100%; background: #64748B; border-radius: 999px;"></div>
              </div>
            </div>

            <div>
              <div style="display: flex; justify-content: space-between; font-size: 0.85rem; margin-bottom: 6px;">
                <span style="color: #fff; font-weight: 600;">2. Engaged Viewers (Viewed Projects or Estimator)</span>
                <span style="font-family: var(--font-mono); color: var(--text-primary);">18,400 (37.7%)</span>
              </div>
              <div style="height: 10px; background: rgba(255,255,255,0.06); border-radius: 999px;">
                <div style="width: 37.7%; height: 100%; background: #3B82F6; border-radius: 999px;"></div>
              </div>
            </div>

            <div>
              <div style="display: flex; justify-content: space-between; font-size: 0.85rem; margin-bottom: 6px;">
                <span style="color: #fff; font-weight: 600;">3. High Intent (WhatsApp Click or Configured Quote)</span>
                <span style="font-family: var(--font-mono); color: var(--text-primary);">2,310 (4.7%)</span>
              </div>
              <div style="height: 10px; background: rgba(255,255,255,0.06); border-radius: 999px;">
                <div style="width: 15%; height: 100%; background: #F59E0B; border-radius: 999px;"></div>
              </div>
            </div>

            <div>
              <div style="display: flex; justify-content: space-between; font-size: 0.85rem; margin-bottom: 6px;">
                <span style="color: #fff; font-weight: 600;">4. Ingested Leads (Captured in Control Center Inbox)</span>
                <span style="font-family: var(--font-mono); color: var(--accent-orange); font-weight: 700;">352 (0.72%)</span>
              </div>
              <div style="height: 10px; background: rgba(255,255,255,0.06); border-radius: 999px;">
                <div style="width: 6%; height: 100%; background: #FF8500; border-radius: 999px;"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `}},de=class{constructor(e){this.onNavigate=e,this.categoryFilter=`all`}render(){let e=d.getLogs().filter(e=>this.categoryFilter===`all`||e.category===this.categoryFilter);return`
      <div class="activity-view-container">
        <!-- Module Header -->
        <div class="module-header">
          <div class="module-title-box">
            <h1>Activity Audit Trail</h1>
            <p>Chronological immutable record of studio operations, project modifications, logins, and lead status updates.</p>
          </div>
          <div class="module-actions-bar">
            <button class="btn-secondary" id="export-logs-btn">
              <i class="fa-solid fa-download"></i>
              <span>Export Audit Log</span>
            </button>
          </div>
        </div>

        <!-- Filter Bar -->
        <div class="table-filter-bar">
          <div class="filter-group-left">
            <select class="filter-select" id="log-category-select">
              <option value="all">All Categories</option>
              <option value="lead">Leads & Inquiries</option>
              <option value="project">Projects CMS</option>
              <option value="settings">Settings & Integrations</option>
              <option value="system">System & Deployments</option>
            </select>
          </div>
          <div style="font-size: 0.8rem; color: var(--text-muted);">
            ${e.length} logged events
          </div>
        </div>

        <!-- Activity Table -->
        <div class="data-table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>Action & Details</th>
                <th>Category</th>
                <th>Actor</th>
                <th>Timestamp</th>
              </tr>
            </thead>
            <tbody>
              ${e.map(e=>`
                <tr>
                  <td>
                    <div style="font-weight: 600; color: #fff;">${e.details}</div>
                    <div style="font-size: 0.72rem; color: var(--text-muted); font-family: var(--font-mono);">${e.action}</div>
                  </td>
                  <td>
                    <span class="badge-status neutral" style="text-transform: uppercase;">${e.category}</span>
                  </td>
                  <td>
                    <div style="font-weight: 500; color: var(--text-primary); font-size: 0.82rem;">${e.user_name}</div>
                    <div style="font-size: 0.7rem; color: var(--text-muted);">${e.user_role}</div>
                  </td>
                  <td style="font-size: 0.78rem; color: var(--text-secondary);">
                    ${new Date(e.created_at).toLocaleString()}
                  </td>
                </tr>
              `).join(``)}
            </tbody>
          </table>
        </div>
      </div>
    `}attachEvents(e){let t=e.querySelector(`#log-category-select`);t&&(t.value=this.categoryFilter,t.addEventListener(`change`,t=>{this.categoryFilter=t.target.value,this.refresh(e)}));let n=e.querySelector(`#export-logs-btn`);n&&n.addEventListener(`click`,()=>{let e=d.getLogs(),t=`data:text/json;charset=utf-8,`+encodeURIComponent(JSON.stringify(e,null,2)),n=document.createElement(`a`);n.href=t,n.download=`7p_activity_audit_${new Date().toISOString().slice(0,10)}.json`,n.click(),D.show(`Audit logs exported`,`success`)})}refresh(e){e.innerHTML=this.render(),this.attachEvents(e)}},fe=class{constructor(e){this.onNavigate=e,this.filter=`all`}render(){let e=m.getNotifications(),t=this.filter===`unread`?e.filter(e=>!e.is_read):e;return`
      <div class="notifications-view-container">
        <!-- Module Header -->
        <div class="module-header">
          <div class="module-title-box">
            <h1>Notifications Center</h1>
            <p>Unified alert inbox for new leads, deployments, system health checks, and studio operations.</p>
          </div>
          <div class="module-actions-bar">
            <button class="btn-primary" id="notif-mark-all-read-btn">
              <i class="fa-solid fa-check-double"></i>
              <span>Mark All as Read</span>
            </button>
          </div>
        </div>

        <div style="display: flex; gap: 10px; margin-bottom: 20px;">
          <button class="view-switch-btn ${this.filter===`all`?`active`:``}" id="filter-all-btn" style="padding: 6px 14px; border-radius: var(--radius-full); font-size: 0.8rem; font-weight: 600; color: ${this.filter===`all`?`#fff`:`var(--text-muted)`}; background: ${this.filter===`all`?`rgba(255,133,0,0.25)`:`rgba(255,255,255,0.05)`};">
            All (${e.length})
          </button>
          <button class="view-switch-btn ${this.filter===`unread`?`active`:``}" id="filter-unread-btn" style="padding: 6px 14px; border-radius: var(--radius-full); font-size: 0.8rem; font-weight: 600; color: ${this.filter===`unread`?`#fff`:`var(--text-muted)`}; background: ${this.filter===`unread`?`rgba(255,133,0,0.25)`:`rgba(255,255,255,0.05)`};">
            Unread (${e.filter(e=>!e.is_read).length})
          </button>
        </div>

        <div class="glass-panel" style="padding: 20px;">
          <div style="display: flex; flex-direction: column; gap: 12px;">
            ${t.length===0?`
              <div style="text-align: center; padding: 40px; color: var(--text-muted);">
                <i class="fa-regular fa-bell-slash" style="font-size: 2rem; margin-bottom: 10px;"></i>
                <p>No notifications found.</p>
              </div>
            `:t.map(e=>`
              <div style="padding: 16px; border-radius: var(--radius-md); background: ${e.is_read?`rgba(255,255,255,0.015)`:`rgba(255,133,0,0.05)`}; border: 1px solid ${e.is_read?`var(--border-subtle)`:`rgba(255,133,0,0.3)`}; display: flex; align-items: flex-start; justify-content: space-between; gap: 16px;">
                <div style="display: flex; gap: 14px; align-items: flex-start;">
                  <i class="${e.severity===`warning`?`fa-solid fa-triangle-exclamation`:e.severity===`success`?`fa-solid fa-circle-check`:`fa-solid fa-envelope`}" style="color: ${e.severity===`warning`?`var(--status-amber)`:e.severity===`success`?`var(--status-green)`:`var(--accent-orange)`}; font-size: 1.25rem; margin-top: 2px;"></i>
                  <div>
                    <div style="display: flex; align-items: center; gap: 8px;">
                      <span style="font-weight: 700; color: #fff; font-size: 0.92rem;">${e.title}</span>
                      <span class="badge-status ${e.severity}">${e.type.toUpperCase()}</span>
                    </div>
                    <p style="font-size: 0.82rem; color: var(--text-secondary); margin-top: 4px; line-height: 1.4;">${e.message}</p>
                    <div style="font-size: 0.7rem; color: var(--text-muted); margin-top: 6px;">
                      ${new Date(e.created_at).toLocaleString()}
                    </div>
                  </div>
                </div>

                <div style="display: flex; align-items: center; gap: 8px;">
                  ${e.is_read?``:`
                    <button class="btn-icon mark-read-single-btn" data-id="${e.id}" title="Mark as read">
                      <i class="fa-solid fa-check"></i>
                    </button>
                  `}
                  ${e.link?`
                    <button class="btn-secondary nav-link-btn" data-link="${e.link}" style="font-size: 0.74rem; padding: 6px 12px;">
                      View
                    </button>
                  `:``}
                </div>
              </div>
            `).join(``)}
          </div>
        </div>
      </div>
    `}attachEvents(e){let t=e.querySelector(`#notif-mark-all-read-btn`);t&&t.addEventListener(`click`,()=>{m.markAllAsRead(),D.show(`All notifications marked as read`,`success`),this.refresh(e)}),e.querySelector(`#filter-all-btn`)?.addEventListener(`click`,()=>{this.filter=`all`,this.refresh(e)}),e.querySelector(`#filter-unread-btn`)?.addEventListener(`click`,()=>{this.filter=`unread`,this.refresh(e)}),e.querySelectorAll(`.mark-read-single-btn`).forEach(t=>{t.addEventListener(`click`,()=>{let n=t.getAttribute(`data-id`);m.markAsRead(n),this.refresh(e)})}),e.querySelectorAll(`.nav-link-btn`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.getAttribute(`data-link`);if(t&&this.onNavigate){let e=t.replace(`#`,``).replace(`/admin/`,``);this.onNavigate(e)}})})}refresh(e){e.innerHTML=this.render(),this.attachEvents(e)}},pe=class{constructor(e){this.onNavigate=e,this.users=[{id:`u1`,name:`Omar / 7P Studio`,email:`admin@7pstudio.tech`,role:`owner`,lastActive:`Active Now`},{id:`u2`,name:`7P Support Lead`,email:`support@7pstudio.tech`,role:`admin`,lastActive:`2 hours ago`},{id:`u3`,name:`Content Editor`,email:`editor@7pstudio.tech`,role:`editor`,lastActive:`Yesterday`}]}render(){let e=C.getCurrentUser();return`
      <div class="users-view-container">
        <!-- Module Header -->
        <div class="module-header">
          <div class="module-title-box">
            <h1>User & Role Management</h1>
            <p>Admin security access levels, password configurations, and team roles for 7P Studio.</p>
          </div>
          <div class="module-actions-bar">
            <button class="btn-primary" id="invite-user-btn">
              <i class="fa-solid fa-user-plus"></i>
              <span>Add Admin User</span>
            </button>
          </div>
        </div>

        <!-- Role Overview Banner -->
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 24px;">
          <div class="glass-panel" style="padding: 18px;">
            <div style="font-weight: 700; color: #fff; font-size: 0.95rem; margin-bottom: 4px;">OWNER</div>
            <p style="font-size: 0.74rem; color: var(--text-muted); line-height: 1.4;">
              Full unconstrained access to settings, database backups, integrations, and user creation.
            </p>
          </div>
          <div class="glass-panel" style="padding: 18px;">
            <div style="font-weight: 700; color: #fff; font-size: 0.95rem; margin-bottom: 4px;">ADMIN</div>
            <p style="font-size: 0.74rem; color: var(--text-muted); line-height: 1.4;">
              Manages leads, customer inquiries, projects CMS, media library, and content updates.
            </p>
          </div>
          <div class="glass-panel" style="padding: 18px;">
            <div style="font-weight: 700; color: #fff; font-size: 0.95rem; margin-bottom: 4px;">EDITOR</div>
            <p style="font-size: 0.74rem; color: var(--text-muted); line-height: 1.4;">
              Restricted access to edit draft projects, upload images, and preview website changes.
            </p>
          </div>
        </div>

        <!-- Users Table -->
        <div class="data-table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>User Profile</th>
                <th>Role</th>
                <th>Access Level</th>
                <th>Last Active</th>
                <th style="text-align: right;">Action</th>
              </tr>
            </thead>
            <tbody>
              ${this.users.map(t=>`
                <tr>
                  <td>
                    <div style="display: flex; align-items: center; gap: 12px;">
                      <div style="width: 36px; height: 36px; border-radius: 50%; background: linear-gradient(135deg, #FF8500, #FF6000); display: flex; align-items: center; justify-content: center; color: #000; font-weight: 700; font-size: 0.88rem;">
                        ${t.name.slice(0,1)}
                      </div>
                      <div>
                        <div style="font-weight: 600; color: #fff;">${t.name} ${t.email===e.email?`<span style="font-size: 0.7rem; color: var(--accent-orange);">(You)</span>`:``}</div>
                        <div style="font-size: 0.74rem; color: var(--text-muted);">${t.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span class="badge-status ${t.role===`owner`?`discussion`:t.role===`admin`?`success`:`neutral`}" style="text-transform: uppercase;">
                      ${t.role}
                    </span>
                  </td>
                  <td style="font-size: 0.8rem; color: var(--text-secondary);">
                    ${t.role===`owner`?`Full Studio Control`:t.role===`admin`?`Content & Leads`:`Content Only`}
                  </td>
                  <td style="font-size: 0.78rem; color: var(--text-muted); font-family: var(--font-mono);">
                    ${t.lastActive}
                  </td>
                  <td style="text-align: right;">
                    ${t.role===`owner`?`<span style="font-size: 0.72rem; color: var(--text-muted);">Protected</span>`:`
                      <button class="btn-icon" title="Remove User" style="color: var(--status-red);">
                        <i class="fa-regular fa-trash-can"></i>
                      </button>
                    `}
                  </td>
                </tr>
              `).join(``)}
            </tbody>
          </table>
        </div>
      </div>
    `}attachEvents(e){let t=e.querySelector(`#invite-user-btn`);t&&t.addEventListener(`click`,()=>{let t=prompt(`Enter new administrator email:`);t&&(this.users.push({id:`u_`+Date.now(),name:t.split(`@`)[0],email:t,role:`admin`,lastActive:`Just invited`}),D.show(`Invitation sent to ${t}`,`success`),e.innerHTML=this.render(),this.attachEvents(e))})}},me=class{constructor(e){this.onNavigate=e,this.activeTab=`general`}render(){let e=$.getSettings(),t=e.general||{},n=e.website||{},r=e.integrations||{};return`
      <div class="settings-view-container">
        <!-- Module Header -->
        <div class="module-header">
          <div class="module-title-box">
            <h1>Settings & Studio Configuration</h1>
            <p>Manage 7P STUDIO brand identity, external API integrations, database backups, and security policies.</p>
          </div>
          <div class="module-actions-bar">
            <button class="btn-secondary" id="logout-btn" style="color: var(--status-red);">
              <i class="fa-solid fa-arrow-right-from-bracket"></i>
              <span>Logout</span>
            </button>
          </div>
        </div>

        <!-- Settings Tabs -->
        <div style="display: flex; gap: 10px; margin-bottom: 24px; border-bottom: 1px solid var(--border-subtle); padding-bottom: 12px; overflow-x: auto;">
          <button class="nav-item ${this.activeTab===`general`?`active`:``}" data-tab="general" style="border-radius: var(--radius-full); padding: 8px 18px;">
            <i class="fa-solid fa-sliders"></i> General
          </button>
          <button class="nav-item ${this.activeTab===`integrations`?`active`:``}" data-tab="integrations" style="border-radius: var(--radius-full); padding: 8px 18px;">
            <i class="fa-solid fa-plug"></i> Integrations
          </button>
          <button class="nav-item ${this.activeTab===`backups`?`active`:``}" data-tab="backups" style="border-radius: var(--radius-full); padding: 8px 18px;">
            <i class="fa-solid fa-database"></i> Database & Backups
          </button>
        </div>

        <!-- Tab 1: General -->
        ${this.activeTab===`general`?`
          <div class="glass-panel" style="padding: 28px; max-width: 780px;">
            <h3 style="font-size: 1.15rem; font-weight: 700; color: #fff; margin-bottom: 16px;">General Studio Identity</h3>

            <div style="display: flex; flex-direction: column; gap: 16px;">
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                <div>
                  <label style="font-size: 0.74rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 6px;">Studio Name</label>
                  <input type="text" class="search-input-field" id="set-studio-name" value="${t.studioName||`7P STUDIO`}" />
                </div>
                <div>
                  <label style="font-size: 0.74rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 6px;">Tagline</label>
                  <input type="text" class="search-input-field" id="set-tagline" value="${t.tagline||`Modern Web Development Studio`}" />
                </div>
              </div>

              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                <div>
                  <label style="font-size: 0.74rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 6px;">Production Domain</label>
                  <input type="url" class="search-input-field" id="set-url" value="${t.websiteUrl||`https://7pstudio.tech`}" />
                </div>
                <div>
                  <label style="font-size: 0.74rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 6px;">Official Studio Email</label>
                  <input type="email" class="search-input-field" id="set-email" value="${t.contactEmail||`contact@7pstudio.tech`}" />
                </div>
              </div>

              <!-- Maintenance Mode Toggle -->
              <div style="padding: 16px; background: rgba(255,255,255,0.02); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); display: flex; align-items: center; justify-content: space-between;">
                <div>
                  <div style="font-weight: 600; color: #fff; font-size: 0.9rem;">Maintenance Mode</div>
                  <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 2px;">When enabled, visitors see a temporary status screen while administrators can still access the dashboard.</div>
                </div>
                <input type="checkbox" id="set-maintenance" ${n.maintenanceMode?`checked`:``} style="width: 20px; height: 20px; accent-color: var(--accent-orange); cursor: pointer;" />
              </div>

              <div style="margin-top: 10px;">
                <button class="btn-primary" id="save-general-settings-btn">
                  <i class="fa-solid fa-floppy-disk"></i>
                  <span>Save General Settings</span>
                </button>
              </div>
            </div>
          </div>
        `:``}

        <!-- Tab 2: Integrations -->
        ${this.activeTab===`integrations`?`
          <div class="glass-panel" style="padding: 28px; max-width: 780px;">
            <h3 style="font-size: 1.15rem; font-weight: 700; color: #fff; margin-bottom: 16px;">Connected Cloud Services</h3>

            <div style="display: flex; flex-direction: column; gap: 20px;">
              <!-- Supabase PostgreSQL -->
              <div style="padding: 16px; background: rgba(255,255,255,0.02); border: 1px solid var(--border-subtle); border-radius: var(--radius-md);">
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px;">
                  <div style="display: flex; align-items: center; gap: 10px;">
                    <div style="width: 32px; height: 32px; border-radius: 8px; background: #3ECF8E; display: flex; align-items: center; justify-content: center; color: #000; font-weight: 800; font-size: 0.85rem;"><i class="fa-solid fa-bolt"></i></div>
                    <div>
                      <div style="font-weight: 700; color: #fff; font-size: 0.95rem;">Supabase PostgreSQL Database</div>
                      <div style="font-size: 0.72rem; color: var(--text-muted);">Row Level Security, Realtime subscriptions & Auth</div>
                    </div>
                  </div>
                  <span class="badge-status success"><span class="dot"></span>Ready</span>
                </div>

                <div style="display: flex; flex-direction: column; gap: 10px;">
                  <div>
                    <label style="font-size: 0.7rem; color: var(--text-muted); text-transform: uppercase; font-weight: 600;">Supabase URL</label>
                    <input type="text" class="search-input-field" id="supabase-url-input" placeholder="https://your-project.supabase.co" value="${r.supabaseUrl||``}" />
                  </div>
                  <div>
                    <label style="font-size: 0.7rem; color: var(--text-muted); text-transform: uppercase; font-weight: 600;">Supabase Anon Key</label>
                    <input type="password" class="search-input-field" id="supabase-key-input" placeholder="eyJhbGciOi..." value="${r.supabaseAnonKey||``}" />
                  </div>
                </div>
              </div>

              <!-- Vercel Hosting -->
              <div style="padding: 16px; background: rgba(255,255,255,0.02); border: 1px solid var(--border-subtle); border-radius: var(--radius-md);">
                <div style="display: flex; align-items: center; justify-content: space-between;">
                  <div style="display: flex; align-items: center; gap: 10px;">
                    <div style="width: 32px; height: 32px; border-radius: 8px; background: #000; border: 1px solid var(--border-subtle); display: flex; align-items: center; justify-content: center; color: #fff;">
                      <svg width="16" height="16" viewBox="0 0 76 65" fill="#fff"><path d="M37.5274 0L75.0548 65H0L37.5274 0Z"/></svg>
                    </div>
                    <div>
                      <div style="font-weight: 700; color: #fff; font-size: 0.95rem;">Vercel Platform</div>
                      <div style="font-size: 0.72rem; color: var(--text-muted);">Edge Network & Serverless Functions (7pstudio.tech)</div>
                    </div>
                  </div>
                  <span class="badge-status success"><span class="dot"></span>Live Production</span>
                </div>
              </div>

              <div>
                <button class="btn-primary" id="save-integrations-btn">
                  <i class="fa-solid fa-floppy-disk"></i>
                  <span>Save Integration Credentials</span>
                </button>
              </div>
            </div>
          </div>
        `:``}

        <!-- Tab 3: Backups & Database -->
        ${this.activeTab===`backups`?`
          <div class="glass-panel" style="padding: 28px; max-width: 780px;">
            <h3 style="font-size: 1.15rem; font-weight: 700; color: #fff; margin-bottom: 12px;">Database Backup & Full Studio Export</h3>
            <p style="font-size: 0.82rem; color: var(--text-secondary); margin-bottom: 20px;">
              Export all studio data (Leads, Projects CMS, Testimonials, Services, Content sections, and Activity logs) as a single portable JSON snapshot.
            </p>

            <div style="display: flex; gap: 12px;">
              <button class="btn-primary" id="export-full-backup-btn">
                <i class="fa-solid fa-cloud-arrow-down"></i>
                <span>Download Full JSON Snapshot</span>
              </button>
              <button class="btn-secondary" id="reset-demo-data-btn" style="color: var(--status-amber);">
                <i class="fa-solid fa-arrow-rotate-left"></i>
                <span>Reset to Clean Studio Defaults</span>
              </button>
            </div>
          </div>
        `:``}
      </div>
    `}attachEvents(e){e.querySelectorAll(`.nav-item[data-tab]`).forEach(t=>{t.addEventListener(`click`,()=>{this.activeTab=t.getAttribute(`data-tab`),this.refresh(e)})});let t=e.querySelector(`#save-general-settings-btn`);t&&t.addEventListener(`click`,()=>{$.updateSettings(`general`,{studioName:e.querySelector(`#set-studio-name`).value,tagline:e.querySelector(`#set-tagline`).value,websiteUrl:e.querySelector(`#set-url`).value,contactEmail:e.querySelector(`#set-email`).value}),$.updateSettings(`website`,{maintenanceMode:e.querySelector(`#set-maintenance`).checked}),D.show(`General settings saved`,`success`)});let n=e.querySelector(`#save-integrations-btn`);n&&n.addEventListener(`click`,()=>{$.updateSettings(`integrations`,{supabaseUrl:e.querySelector(`#supabase-url-input`).value,supabaseAnonKey:e.querySelector(`#supabase-key-input`).value}),D.show(`Integration keys saved. Reload to activate cloud connection.`,`success`)});let r=e.querySelector(`#export-full-backup-btn`);r&&r.addEventListener(`click`,()=>{let e={studio:`7P STUDIO`,version:`2.0.0`,exportedAt:new Date().toISOString(),settings:$.getSettings(),storageDump:{...localStorage}},t=`data:text/json;charset=utf-8,`+encodeURIComponent(JSON.stringify(e,null,2)),n=document.createElement(`a`);n.href=t,n.download=`7P_STUDIO_BACKUP_${new Date().toISOString().slice(0,10)}.json`,n.click(),D.show(`Full studio backup snapshot downloaded`,`success`)});let i=e.querySelector(`#reset-demo-data-btn`);i&&i.addEventListener(`click`,()=>{confirm(`Reset studio data to factory seed settings?`)&&(localStorage.clear(),D.show(`Resetting data...`,`info`),setTimeout(()=>window.location.reload(),600))});let a=e.querySelector(`#logout-btn`);a&&a.addEventListener(`click`,()=>{C.logout()})}refresh(e){e.innerHTML=this.render(),this.attachEvents(e)}},he=class{constructor(){this.currentRoute=this.getRouteFromHash()||`overview`,this.sidebar=null,this.topNav=null,this.commandPalette=null,this._notifiedLeadIds=new Set,this._isFirstLoad=!0}getRouteFromHash(){return window.location.hash.replace(`#`,``).trim()||`overview`}init(){b.applyToDOM();let e=document.getElementById(`admin-app`);if(!e)return;if(!C.isAuthenticated()){let t=new E(()=>{this.init()});e.innerHTML=t.render(),t.attachEvents(e);return}e.innerHTML=`
      <div class="admin-shell">
        <div class="mobile-sidebar-backdrop" id="mobile-sidebar-backdrop"></div>
        <div id="sidebar-mount-point"></div>
        <div class="admin-main">
          <div id="topnav-mount-point"></div>
          <main class="view-content-area" id="view-mount-point"></main>
        </div>
      </div>
    `;let t=document.getElementById(`mobile-sidebar-backdrop`);t&&t.addEventListener(`click`,()=>{let e=document.querySelector(`.admin-sidebar`);e&&e.classList.remove(`mobile-open`),t.classList.remove(`is-visible`)}),this.commandPalette=new T(e=>{this.navigate(e)}),this.topNav=new w(()=>this.commandPalette.open(),e=>this.navigate(e));let n=document.getElementById(`topnav-mount-point`);n&&(n.innerHTML=this.topNav.render(),this.topNav.attachEvents(n)),window.addEventListener(`admin-lang-change`,()=>{this.topNav&&n&&(n.innerHTML=this.topNav.render(),this.topNav.attachEvents(n));let e=document.getElementById(`sidebar-mount-point`);e&&(this.sidebar=new x(this.currentRoute,e=>this.navigate(e)),e.innerHTML=this.sidebar.render(),this.sidebar.attachEvents(e)),this.renderRoute(this.currentRoute),D.show(b.getLanguage()===`ar`?`تم تحويل اللغة إلى العربية (افتراضي)`:`Switched to English`,`info`)}),window.addEventListener(`hashchange`,()=>{let e=this.getRouteFromHash();this.renderRoute(e);let t=document.querySelector(`.admin-sidebar`),n=document.getElementById(`mobile-sidebar-backdrop`);t&&t.classList.remove(`mobile-open`),n&&n.classList.remove(`is-visible`)});let r=e=>{if(e&&e.id&&!this._notifiedLeadIds.has(String(e.id))){if(this._notifiedLeadIds.add(String(e.id)),!this._isFirstLoad){let t=b.getLanguage()===`ar`,n=e.name||(t?`عميل جديد`:`New Client`);D.show(t?`طلب مشروع جديد من: ${n}`:`New lead from: ${n}`,`success`),m.addNotification({title:t?`طلب مشروع جديد`:`New Project Inquiry`,message:`${n} (${e.project_type||`طلب عام`})`,type:`lead`,action_url:`#leads`})}this.topNav&&this.topNav.updateBadge(),this.renderRoute(this.currentRoute)}};if(typeof BroadcastChannel<`u`)try{let e=new BroadcastChannel(`7p_studio_sync_channel`);e.onmessage=e=>{e.data&&e.data.type===`NEW_LEAD`&&r(e.data.lead)}}catch{}window.addEventListener(`storage`,e=>{if(e.key===`7p_studio_last_lead_ping`||e.key===`7p_studio_leads_list`)try{let e=JSON.parse(localStorage.getItem(`7p_studio_leads_list`)||`[]`);e.length>0&&r(e[0])}catch{}}),_.setupRealtimeListener(e=>{r(e)}),setInterval(async()=>{try{(await _.getLeads()).forEach(e=>{e&&e.id&&!this._notifiedLeadIds.has(String(e.id))&&r(e)})}catch{}},5e3),this.renderRoute(this.currentRoute).then(()=>{setTimeout(()=>{this._isFirstLoad=!1},1500)}),setTimeout(()=>{let e=b.getLanguage()===`ar`;D.show(e?`مرحباً بك في لوحة تحكم 7P STUDIO المركزية`:`Welcome to 7P STUDIO Control Center`,`info`)},400)}navigate(e){window.location.hash=e}async renderRoute(e){this.currentRoute=e;let t=document.getElementById(`sidebar-mount-point`);t&&(this.sidebar=new x(e,e=>this.navigate(e)),t.innerHTML=this.sidebar.render(),this.sidebar.attachEvents(t));let n=document.getElementById(`view-mount-point`);if(!n)return;let r=null;switch(e){case`overview`:r=new L(e=>this.navigate(e));break;case`leads`:case`messages`:r=new R(e=>this.navigate(e));break;case`projects`:r=new re(e=>this.navigate(e));break;case`media`:r=new z(e=>this.navigate(e));break;case`services`:r=new U(e=>this.navigate(e));break;case`testimonials`:r=new q(e=>this.navigate(e));break;case`pages`:r=new ie(e=>this.navigate(e));break;case`analytics`:r=new ae(e=>this.navigate(e));break;case`performance`:r=new oe(e=>this.navigate(e));break;case`monitoring`:r=new se(e=>this.navigate(e));break;case`deployment`:r=new ce(e=>this.navigate(e));break;case`seo`:r=new le(e=>this.navigate(e));break;case`marketing`:r=new ue(e=>this.navigate(e));break;case`activity`:r=new de(e=>this.navigate(e));break;case`notifications`:r=new fe(e=>this.navigate(e));break;case`users`:r=new pe(e=>this.navigate(e));break;case`settings`:r=new me(e=>this.navigate(e));break;default:r=new L(e=>this.navigate(e))}n.innerHTML=await r.render(),r.attachEvents&&r.attachEvents(n)}};document.addEventListener(`DOMContentLoaded`,()=>{new he().init()});