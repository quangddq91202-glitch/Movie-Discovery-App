//1. Du lieu phim
const movies = [
    { 
        id: 1, 
        title: "Inception", 
        year: 2010, 
        genres: ["Hành động", "Viễn tưởng"], 
        poster: "images/Inception_(2010)_theatrical_poster.jpg",
        director: "Christopher Nolan",
        cast: "Leonardo DiCaprio, Joseph Gordon-Levitt",
        description: "Một đạo tặc có khả năng xâm nhập vào giấc mơ của người khác để đánh cắp bí mật, nhưng anh phải đối mặt với một nhiệm vụ bất khả thi là cấy ý tưởng vào đầu đối tượng."
    },
    { 
        id: 2, 
        title: "Spider-Man-I", 
        year: 2002, 
        genres: ["Hành động"], 
        poster: "images/Spider-Man-l_poster.jpg",
        director: "Sam Raimi",
        cast: "Tobey Maguire, Kirsten Dunst",
        description: "Chuyện phim xoay quanh Peter Parker, một cậu học sinh trung học nhút nhát. Cuộc đời Peter thay đổi vĩnh viễn sau khi bị một con nhện biến đổi gen cắn."
    },
    { 
        id: 3, 
        title: "Dune: Part Two", 
        year: 2024, 
        genres: ["Viễn tưởng", "Phiêu lưu"], 
        poster: "images/Dune_Part_Two_poster.jpeg",
        director: "Denis Villeneuve",
        cast: "Timothée Chalamet, Zendaya",
        description: "Paul Atreides hợp lực với Chani và người Fremen để trả thù những kẻ đã hủy diệt gia đình mình."
    },
    { 
        id: 4, 
        title: "The Dark Knight", 
        year: 2008, 
        genres: ["Hành động", "Tội phạm"], 
        poster: "images/The_Dark_Knight_(2008_film)_poster.jpg",
        director: "Christopher Nolan",
        cast: "Christian Bale, Heath Ledger",
        description: "Batman phải đối mặt với tên tội phạm điên loạn Joker, kẻ muốn biến thành phố Gotham thành một vùng đất hỗn loạn."
    },
    { 
        id: 5, 
        title: "Parasite", 
        year: 2019, 
        genres: ["Tâm lý", "Kịch tính"], 
        poster: "images/Poster_phim_Parasite_2019.jpg",
        director: "Bong Joon-ho",
        cast: "Song Kang-ho, Lee Sun-kyun",
        description: "Câu chuyện về một gia đình nghèo khổ lên kế hoạch xâm nhập vào cuộc sống của một gia đình giàu có."
    }
];

// 2. Bien trang thai (State)
let selectedGenres = [];
let searchKeyword = "";

// 3. Ham hien thi Card phim (Co onclick mo Modal)
function displayMovies(data) {
    const grid = document.getElementById('movie-grid');
    if (data.length === 0) {
        grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; padding: 50px;">Không tìm thấy phim phù hợp!</p>`;
        return;
    }
    grid.innerHTML = data.map(m => `
        <div class="movie-card" onclick="openModal(${m.id})">
            <img src="${m.poster}" alt="${m.title}">
            <div class="movie-info">
                <h4>${m.title}</h4>
                <div class="meta">
                    <span>${m.year}</span>
                    <span>${m.genres[0]}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// 4. Tu dong tao Bo loc The loai
function generateGenres() {
    const container = document.getElementById('genre-checkboxes');
    if(!container) return; // Tranh loi neu khong co element
    const allGenres = [...new Set(movies.flatMap(m => m.genres))];

    container.innerHTML = allGenres.map(g => `
        <label class="genre-item">
            <input type="checkbox" value="${g}" class="genre-cb"> ${g}
        </label>
    `).join('');

    document.querySelectorAll('.genre-cb').forEach(cb => {
        cb.addEventListener('change', (e) => {
            if (e.target.checked) selectedGenres.push(e.target.value);
            else selectedGenres = selectedGenres.filter(i => i !== e.target.value);
            filterAll();
        });
    });
}

// 5. Ham loc tong hop (Ten + The loai)
function filterAll() {
    const result = movies.filter(m => {
        const s = m.title.toLowerCase().includes(searchKeyword.toLowerCase());
        const g = selectedGenres.length === 0 || selectedGenres.some(i => m.genres.includes(i));
        return s && g;
    });
    displayMovies(result);
}

// 6. Xu ly Tim kiem (Debounce)
function debounce(fn, delay = 400) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn.apply(this, args), delay);
    };
}

const handleSearch = debounce((e) => {
    searchKeyword = e.target.value;
    filterAll();
});

const searchInput = document.getElementById('search-input');
if(searchInput) searchInput.addEventListener('input', handleSearch);

// 7. Xu ly Dark Mode (LocalStorage)
const themeToggle = document.getElementById('theme-toggle');
if (themeToggle) {
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggle.checked = true;
    }

    themeToggle.addEventListener('change', (e) => {
        const mode = e.target.checked ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', mode);
        localStorage.setItem('theme', mode);
    });
}

// 8. Xu ly Modal 
const modal = document.getElementById('movie-modal');
const closeBtn = document.querySelector('.close-button');

function openModal(movieId) {
    const movie = movies.find(m => m.id === movieId);
    const modalBody = document.getElementById('modal-body');

    modalBody.innerHTML = `
        <div class="modal-detail" style="display: flex; gap: 20px;">
            <img src="${movie.poster}" alt="${movie.title}" style="width: 250px; border-radius: 10px; object-fit: cover;">
            <div class="modal-info">
                <h2 style="color: var(--primary); margin-bottom: 15px;">${movie.title}</h2>
                <p><strong>Đạo diễn:</strong> ${movie.director}</p>
                <p><strong>Diễn viên:</strong> ${movie.cast}</p>
                <p><strong>Năm:</strong> ${movie.year}</p>
                <p><strong>Thể loại:</strong> ${movie.genres.join(', ')}</p>
                <hr style="margin: 15px 0; border: 0; border-top: 1px solid #333;">
                <p><strong>Mô tả:</strong> ${movie.description}</p>
            </div>
        </div>
    `;
    modal.style.display = "block";
}

function showExercise30() {
    const modalBody = document.getElementById('modal-body');
    modalBody.innerHTML = `
        <div style="text-align: center;">
            <h2 style="margin-bottom: 15px;">Kết quả Bài tập 30</h2>
            <img src="images/Quang_baitap30.png" alt="Bai tap 30" 
                 style="width: 70%; max-height: 450px; object-fit: contain; border-radius: 10px; border: 2px solid var(--primary);">
        </div>
    `;
    modal.style.display = "block";
}

if (closeBtn) closeBtn.onclick = () => modal.style.display = "none";
window.onclick = (event) => {
    if (event.target == modal) modal.style.display = "none";
}

// 9. Khoi chay
document.addEventListener('DOMContentLoaded', () => {
    displayMovies(movies);
    generateGenres();
});

//chinh sua bo loc phim theo nam
let yearKeyword = ""; 
function filterAll() {
    const result = movies.filter(m => {
        const s = m.title.toLowerCase().includes(searchKeyword.toLowerCase());
        const g = selectedGenres.length === 0 || selectedGenres.some(i => m.genres.includes(i));
        const y = yearKeyword === "" || m.year.toString() === yearKeyword;
        
        return s && g && y;
    });
    displayMovies(result);
}

document.getElementById('year-input').addEventListener('input', (e) => {
    yearKeyword = e.target.value;
    filterAll();
});

function clearYearFilter() {
    document.getElementById('year-input').value = "";
    yearKeyword = "";
    filterAll();
}
document.getElementById('year-input').addEventListener('input', (e) => {
    yearKeyword = e.target.value;
    const grid = document.getElementById('movie-grid');
    grid.style.opacity = "0.5";
    
    setTimeout(() => {
        filterAll();
        grid.style.opacity = "1";
    }, 200);
});