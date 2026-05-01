document.addEventListener('DOMContentLoaded', function() {
    var users = [
        {
            name: "أبو محمود",
            location: "محافظه قنا",
            rating: "4.9, ☆☆☆☆☆",
            housesCount: 5,
            onPlatform: "4 شهور",
            response: "97%",
            tags: ["شقق فاخرة", "بنتهاوس", "مفروشة"],
            phone: "01000000000",
            email: "mohammed@gmail.com",
            properties: [
                { title: "شقة 3 غرف - سوبر لوكس", price: "5000", img: "https://th.bing.com/th/id/OIP.dSKWbY7Xunt_2_Oa50LYVwHaEK?w=324&h=182&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
                { title: "استوديو مميز", price: "3000", img: "https://th.bing.com/th/id/OIP.QV58lvKaeeCVA9f0Yvs6VAHaDx?w=335&h=178&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
                { title: "غرفة مزدوجه مفروشة", price: "2700", img: "https://th.bing.com/th/id/OIP.QV58lvKaeeCVA9f0Yvs6VAHaDx?w=335&h=178&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
                { title: "شقه مفروشة", price: "3500", img: "https://th.bing.com/th/id/OIP.TcTnKb55lH35EWIfplYlywHaE8?w=264&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
                { title: "غرفة فردية مفروشة", price: "1900", img: "https://th.bing.com/th/id/OIP.WflIur0AwS5-1cMiXILfGQHaDX?w=342&h=158&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" }
            ]
        },
        {
            name: "محمود علي",
            location: "محافظه منفلوط",
            rating: "4.2, ☆☆☆☆☆",
            housesCount: 3,
            onPlatform: "4 شهر",
            response: "80%",
            tags: ["سكن طلاب", "قريب من الخدمات"],
            phone: "01012345678",
            email: "mahmo@gmail.com",
            properties: [
                { title: "غرفة فردية مفروشة", price: "1700", img: "https://th.bing.com/th/id/OIP.QV58lvKaeeCVA9f0Yvs6VAHaDx?w=335&h=178&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
                { title: "غرفة فردية مفروشة", price: "1500", img: "https://th.bing.com/th/id/OIP.TcTnKb55lH35EWIfplYlywHaE8?w=264&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
                { title: "غرفة فردية مفروشة", price: "1500", img: "https://th.bing.com/th/id/OIP.WflIur0AwS5-1cMiXILfGQHaDX?w=342&h=158&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" }
            ]
        },
        {
            name: "الحاج جابر",
            location: "نجع حمادى",
            rating: "3.8, ☆☆☆☆☆",
            housesCount: 3,
            onPlatform: "2 شهر",
            response: "77%",
            tags: ["سكن طلاب", "قريب من الخدمات"],
            phone: "01144556677",
            email: "ahmed@gmail.com",
            properties: [
                { title: "غرفة فردية مفروشة", price: "1900", img: "https://th.bing.com/th/id/OIP.TcTnKb55lH35EWIfplYlywHaE8?w=264&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
                { title: "غرفة فردية مفروشة", price: "2500", img: "https://th.bing.com/th/id/OIP.TcTnKb55lH35EWIfplYlywHaE8?w=264&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
                { title: "غرفة فردية مفروشة", price: "500", img: "https://th.bing.com/th/id/OIP.WflIur0AwS5-1cMiXILfGQHaDX?w=342&h=158&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" }
            ]
        },
        {
            name: "ياسين عبده",
            location: "محافظه أسيوط",
            rating: "4.8, ☆☆☆☆☆",
            housesCount: 2,
            onPlatform: "4 شهر",
            response: "94%",
            tags: ["سكن طلاب", "قريب من الخدمات"],
            phone: "01555667788",
            email: "yaseen@gmail.com",
            properties: [
                { title: "شقه مفروشة", price: "4500", img: "https://th.bing.com/th/id/OIP.HbrwxKhvnrVLax03bS_zyAHaFj?w=244&h=183&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
                { title: "غرفة فردية مفروشة", price: "1200", img: "https://th.bing.com/th/id/OIP.WflIur0AwS5-1cMiXILfGQHaDX?w=342&h=158&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" }
            ]
        },
        {
            name: "أستاذ هاني",
            location: "محافظه سوهاج",
            rating: "4.8, ☆☆☆☆☆",
            housesCount: 4,
            onPlatform: "9 شهر",
            response: "96%",
            tags: ["سكن طلاب", "قريب من الخدمات"],
            phone: "01099887766",
            email: "hany@gmail.com",
            properties: [
                { title: "شقه مفروشة", price: "4500", img: "https://th.bing.com/th/id/OIP.HbrwxKhvnrVLax03bS_zyAHaFj?w=244&h=183&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
                { title: "غرفة فردية مفروشة", price: "1700", img: "https://th.bing.com/th/id/OIP.WflIur0AwS5-1cMiXILfGQHaDX?w=342&h=158&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
                { title: "شقه مفروشة", price: "4500", img: "https://th.bing.com/th/id/OIP.HbrwxKhvnrVLax03bS_zyAHaFj?w=244&h=183&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
                { title: "غرفة فردية مفروشة", price: "1200", img: "https://th.bing.com/th/id/OIP.dSKWbY7Xunt_2_Oa50LYVwHaEK?w=324&h=182&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" }
            ]
        },
        {
            name: "إبراهيم خليل",
            location: "محافظه المنيا",
            rating: "5, ☆☆☆☆☆",
            housesCount: 3,
            onPlatform: "8 شهر",
            response: "99%",
            tags: ["سكن طلاب", "قريب من الخدمات"],
            phone: "01012452678",
            email: "ebraheem@gmail.com",
            properties: [
                { title: "غرفة مزدوجه مفروشة", price: "2700", img: "https://th.bing.com/th/id/OIP.QV58lvKaeeCVA9f0Yvs6VAHaDx?w=335&h=178&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
                { title: "شفه مفروشة", price: "3500", img: "https://th.bing.com/th/id/OIP.TcTnKb55lH35EWIfplYlywHaE8?w=264&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
                { title: "غرفة فردية مفروشة", price: "1900", img: "https://th.bing.com/th/id/OIP.WflIur0AwS5-1cMiXILfGQHaDX?w=342&h=158&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" }
            ]
        },
        {
            name: "أحمد علي",
            location: "قنا, نجع حمادى",
            rating: "4.2, ☆☆☆☆☆",
            housesCount: 3,
            onPlatform: "3 شهر",
            response: "85%",
            tags: ["سكن طلاب", "قريب من الخدمات"],
            phone: "01270280000",
            email: "ahmed@gmail.com",
            properties: [
                { title: "غرفة مزدوجه مفروشة", price: "2700", img: "https://th.bing.com/th/id/OIP.QV58lvKaeeCVA9f0Yvs6VAHaDx?w=335&h=178&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
                { title: "شفه مفروشة", price: "3500", img: "https://th.bing.com/th/id/OIP.TcTnKb55lH35EWIfplYlywHaE8?w=264&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
                { title: "غرفة فردية مفروشة", price: "1900", img: "https://th.bing.com/th/id/OIP.WflIur0AwS5-1cMiXILfGQHaDX?w=342&h=158&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" }
            ]
        },
        {
            name: "مدام عفاف",
            location: "قنا, نجع حمادى",
            rating: "3.2, ☆☆☆",
            housesCount: 3,
            onPlatform: "5 شهر",
            response: "74%",
            tags: ["سكن طلاب", "قريب من الخدمات"],
            phone: "01244556699",
            email: "afaf@gmail.com",
            properties: [
                { title: "غرفة مزدوجه مفروشة", price: "2700", img: "https://th.bing.com/th/id/OIP.QV58lvKaeeCVA9f0Yvs6VAHaDx?w=335&h=178&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
                { title: "شفه مفروشة", price: "3500", img: "https://th.bing.com/th/id/OIP.TcTnKb55lH35EWIfplYlywHaE8?w=264&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
                { title: "غرفة فردية مفروشة", price: "1900", img: "https://th.bing.com/th/id/OIP.WflIur0AwS5-1cMiXILfGQHaDX?w=342&h=158&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" }
            ]
        },
        {
            name: "وليد سعيد",
            location: "مدينه نجع حمادى",
            rating: "4, ☆☆☆☆",
            housesCount: 5,
            onPlatform: "7 شهر",
            response: "80%",
            tags: ["سكن طلاب", "قريب من الخدمات"],
            phone: "01200000000",
            email: "waleed@gmail.com",
            properties: [
                { title: "غرفة مزدوجه مفروشة", price: "2700", img: "https://th.bing.com/th/id/OIP.QV58lvKaeeCVA9f0Yvs6VAHaDx?w=335&h=178&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
                { title: "شفه مفروشة", price: "3500", img: "https://th.bing.com/th/id/OIP.TcTnKb55lH35EWIfplYlywHaE8?w=264&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
                { title: "غرفة فردية مفروشة", price: "1900", img: "https://th.bing.com/th/id/OIP.WflIur0AwS5-1cMiXILfGQHaDX?w=342&h=158&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
                { title: "غرفة مزدوجه مفروشة", price: "2700", img: "https://th.bing.com/th/id/OIP.QV58lvKaeeCVA9f0Yvs6VAHaDx?w=335&h=178&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
                { title: "شفه مفروشة", price: "3500", img: "https://th.bing.com/th/id/OIP.TcTnKb55lH35EWIfplYlywHaE8?w=264&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" }
            ]
        },
        {
            name: "عصام فوزي",
            location: "قنا, نجع حمادى",
            rating: "4.8, ☆☆☆☆",
            housesCount: 6,
            onPlatform: "5 شهر",
            response: "89%",
            tags: ["سكن طلاب", "قريب من الخدمات"],
            phone: "01066554433",
            email: "Esam@gmail.com",
            properties: [
                { title: "غرفة مزدوجه مفروشة", price: "2700", img: "https://th.bing.com/th/id/OIP.QV58lvKaeeCVA9f0Yvs6VAHaDx?w=335&h=178&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
                { title: "شقه مفروشة", price: "3500", img: "https://th.bing.com/th/id/OIP.TcTnKb55lH35EWIfplYlywHaE8?w=264&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
                { title: "غرفة فردية مفروشة", price: "1900", img: "https://th.bing.com/th/id/OIP.WflIur0AwS5-1cMiXILfGQHaDX?w=342&h=158&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
                { title: "غرفة مزدوجه مفروشة", price: "2700", img: "https://th.bing.com/th/id/OIP.QV58lvKaeeCVA9f0Yvs6VAHaDx?w=335&h=178&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
                { title: "شقه مفروشة", price: "3500", img: "https://th.bing.com/th/id/OIP.TcTnKb55lH35EWIfplYlywHaE8?w=264&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
                { title: "غرفة فردية مفروشة", price: "1900", img: "https://th.bing.com/th/id/OIP.WflIur0AwS5-1cMiXILfGQHaDX?w=342&h=158&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" }
            ]
        },
        {
            name: "م. طارق",
            location: "محافظه المنيا",
            rating: "4.8, ☆☆☆☆☆",
            housesCount: 3,
            onPlatform: "5 شهر",
            response: "97%",
            tags: ["سكن طلاب", "قريب من الخدمات"],
            phone: "01512345678",
            email: "tarek@gmail.com",
            properties: [
                { title: "غرفة مزدوجه مفروشة", price: "2700", img: "https://th.bing.com/th/id/OIP.QV58lvKaeeCVA9f0Yvs6VAHaDx?w=335&h=178&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
                { title: "شفه مفروشة", price: "3500", img: "https://th.bing.com/th/id/OIP.TcTnKb55lH35EWIfplYlywHaE8?w=264&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
                { title: "غرفة فردية مفروشة", price: "1900", img: "https://th.bing.com/th/id/OIP.WflIur0AwS5-1cMiXILfGQHaDX?w=342&h=158&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" }
            ]
        },
        {
            name: "د. أشرف",
            location: "محافظه بنى سويف",
            rating: "4.8, ☆☆☆☆☆",
            housesCount: 3,
            onPlatform: "5 شهر",
            response: "95%",
            tags: ["سكن طلاب", "قريب من الخدمات"],
            phone: "012445575699",
            email: "ashref@gmail.com",
            properties: [
                { title: "غرفة مزدوجه مفروشة", price: "2700", img: "https://th.bing.com/th/id/OIP.QV58lvKaeeCVA9f0Yvs6VAHaDx?w=335&h=178&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
                { title: "شفه مفروشة", price: "3500", img: "https://th.bing.com/th/id/OIP.TcTnKb55lH35EWIfplYlywHaE8?w=264&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
                { title: "غرفة فردية مفروشة", price: "1900", img: "https://th.bing.com/th/id/OIP.WflIur0AwS5-1cMiXILfGQHaDX?w=342&h=158&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" }
            ]
        }
    ];

    var container = document.getElementById('cards-container');
    var loadMoreBtn = document.getElementById('load-more-btn');
    var visibleOwnersCount = 4;

    function buildCardHtml(user, index) {
        var tagsHtml = '';
        for (var i = 0; i < user.tags.length; i++) {
            tagsHtml += '<span class="badge text-dark tag-orange me-1 mb-1">' + user.tags[i] + '</span>';
        }

        return '<div class="details border p-3 shadow-sm text-center">' +
            '<i class="fa-solid fa-circle-user avatar-icon"></i>' +
            '<h3 class="h5">' + user.name + '</h3>' +
            '<p class="text-muted small">' + user.location + '</p>' +
            '<div class="stars-row mb-2"><span class="rating-text">' + user.rating + '</span></div>' +
            '<hr>' +
            '<div class="d-flex justify-content-between mb-3 flex-wrap">' +
                '<div class="mini-stat"><span class="val">' + user.housesCount + '</span>سكن متاح</div>' +
                '<div class="mini-stat"><span class="val">' + user.onPlatform + '</span>على المنصة</div>' +
                '<div class="mini-stat"><span class="val">' + user.response + '</span>استجابة</div>' +
            '</div>' +
            '<div class="mb-3">' + tagsHtml + '</div>' +
            '<div class="d-flex gap-2 flex-column flex-sm-row">' +
                '<button class="btn btn-outline-info btn-sm flex-grow-1" onclick="showHouses(' + index + ')">عرض السكنات</button>' +
                '<button class="btn btn-info btn-sm text-white flex-grow-1" onclick="showContact(' + index + ')">تواصل</button>' +
            '</div>' +
        '</div>';
    }

    function renderOwners(limit) {
        if (!container) {
            return;
        }

        var visibleUsers = users.slice(0, limit);
        container.innerHTML = '';

        for (var i = 0; i < visibleUsers.length; i++) {
            container.innerHTML += buildCardHtml(visibleUsers[i], i);
        }

        if (loadMoreBtn) {
            loadMoreBtn.style.display = (limit >= users.length ? 'none' : 'flex');
        }
    }

    renderOwners(visibleOwnersCount);

    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            visibleOwnersCount += 4;
            renderOwners(visibleOwnersCount);
        });
    }

    window.showContact = function(index) {
        var user = users[index];
        var html = '<div class="contact-info">' +
            '<div class="contact-row"><span class="contact-label">الاسم</span><span class="contact-value">' + user.name + '</span></div>' +
            '<div class="contact-row"><span class="contact-label">الهاتف</span><span class="contact-value">' + user.phone + '</span></div>' +
            '<div class="contact-row"><span class="contact-label">البريد</span><span class="contact-value">' + user.email + '</span></div>' +
        '</div>' +
        '<div class="d-grid gap-2">' +
            '<a href="https://wa.me/' + user.phone + '" class="btn btn-success">واتساب</a>' +
            '<a href="tel:' + user.phone + '" class="btn btn-primary">اتصال هاتفي</a>' +
        '</div>';

        document.getElementById('contact-content').innerHTML = html;
        document.getElementById('contactModal').style.display = 'flex';
    };

    window.showHouses = function(index) {
        var user = users[index];
        document.getElementById('house-modal-title').innerText = 'سكنات ' + user.name;

        var housesList = '';
        for (var j = 0; j < user.properties.length; j++) {
            var h = user.properties[j];
            housesList += '<div class="border rounded p-3 mb-3 d-flex align-items-center gap-3">' +
                '<img src="' + h.img + '" width="80" class="rounded">' +
                '<div><h6 class="mb-1">' + h.title + '</h6>' +
                '<p class="text-success fw-bold mb-0">' + h.price + ' جنيه / شهر</p></div>' +
            '</div>';
        }

        if (!housesList) {
            housesList = '<p>لا توجد سكنات متاحة حالياً</p>';
        }

        document.getElementById('houses-content').innerHTML = housesList;
        document.getElementById('housesModal').style.display = 'flex';
    };

    window.closeModal = function(id) {
        var modal = document.getElementById(id);
        if (modal) {
            modal.style.display = 'none';
        }
    };

    window.onclick = function(event) {
        if (event.target.className === 'custom-modal-overlay') {
            event.target.style.display = 'none';
        }
    };
});
