<script setup lang="ts">
import { ref, onMounted } from 'vue'

// Projects data with local downloaded asset paths
const projects = [
  {
    id: 1,
    title: 'Desain Layout Web Company Profile',
    desc: 'Mockup antarmuka website profil perusahaan dengan estetika modern.',
    img: '/_assets/media/9c63023122572f95b83bcdfd91589ee9.jpg',
    category: 'web',
    tags: ['UI/UX', 'Figma', 'Web Design']
  },
  {
    id: 2,
    title: 'UI Dashboard Web & Mobile',
    desc: 'Desain dashboard responsive yang bersih dan berfokus pada kemudahan navigasi.',
    img: '/_assets/media/9dbd20afac63bd4a6818dcc3ed9a19f2.jpg',
    category: 'web',
    tags: ['UI/UX', 'Responsive', 'Mobile App']
  },
  {
    id: 3,
    title: 'Dashboard Sensor IoT Tanah',
    desc: 'Pembuatan alat sensor kelembapan tanah berbasis IoT lengkap dengan tampilan data sensor.',
    img: '/_assets/media/a60842a4df2c9f1f34723b638bda19e5.png',
    category: 'web',
    tags: ['IoT', 'Web App', 'HTML/CSS/PHP']
  },
  {
    id: 4,
    title: 'Company Profile GAFI Website',
    desc: 'Penyusunan dan pembuatan website company profile PT Golden Aroma Food Indonesia.',
    img: '/_assets/media/1d1bea4702c1ef2661369c2be813827b.png',
    category: 'web',
    tags: ['HTML', 'CSS', 'PHP', 'Bootstrap']
  },
  {
    id: 5,
    title: 'Instagram Konten Kreatif GAFI',
    desc: 'Visual promosi media sosial beresolusi tinggi untuk pemasaran produk kuliner GAFI.',
    img: '/_assets/media/e48e1c410e0ad3c2e77dff8ee71de1e5.jpg',
    category: 'media',
    tags: ['Content Creator', 'Canva', 'Design']
  },
  {
    id: 6,
    title: 'Video Promosi TikTok & Reels',
    desc: 'Video pendek sinematik untuk promosi media sosial PT Golden Aroma Food Indonesia.',
    img: '/_assets/video/069582ccbe8ef756c73cb8923abed4cb.jpg',
    category: 'media',
    tags: ['Videography', 'CapCut', 'Video Editing']
  },
  {
    id: 7,
    title: 'Dokumentasi Acara Perusahaan',
    desc: 'Pengambilan video dan editing dokumentasi kegiatan magang dan operasional kantor.',
    img: '/_assets/video/df829efa1c3d43b1ad5baf41a0f5910c.jpg',
    category: 'media',
    tags: ['Videography', 'Creative Media', 'CapCut']
  },
  {
    id: 8,
    title: 'Review Produk Kreatif Video',
    desc: 'Mengembangkan konsep dan mengedit video ulasan produk dengan gaya modern.',
    img: '/_assets/video/22b3ff54b77f07a0438fb7886df5b393.jpg',
    category: 'media',
    tags: ['Video Editing', 'Content Creator', 'CapCut']
  },
  {
    id: 9,
    title: 'Desain Promosi Grafis Digital',
    desc: 'Pembuatan banner promosi untuk optimalisasi digital branding perusahaan.',
    img: '/_assets/media/4667ddefd07297c48c303012068f2e86.png',
    category: 'media',
    tags: ['Graphic Design', 'Branding', 'Canva']
  },
  {
    id: 10,
    title: 'Fotografi Produk & Model',
    desc: 'Hasil potret produk kuliner bermutu tinggi untuk katalog digital GAFI.',
    img: '/_assets/media/6b9924b67d8a03d7718a30c5fe466480.jpg',
    category: 'media',
    tags: ['Photography', 'Lighting', 'Product Shoot']
  }
]

// Soft skills list with local check state
const softSkills = ref([
  { name: 'Disiplin dan Tanggung Jawab', checked: true },
  { name: 'Komunikasi yang Baik', checked: true },
  { name: 'Kerja Sama Tim', checked: true },
  { name: 'Adaptabilitas', checked: true },
  { name: 'Teliti dalam Bekerja', checked: true }
])

const activeCategory = ref('all')
const filteredProjects = ref(projects)

function setCategory(cat: string) {
  activeCategory.value = cat
  if (cat === 'all') {
    filteredProjects.value = projects
  } else {
    filteredProjects.value = projects.filter(p => p.category === cat)
  }
}

// Scroll reveal implementation
onMounted(() => {
  const reveals = document.querySelectorAll('.scroll-reveal')
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active')
      }
    })
  }, { threshold: 0.1 })
  
  reveals.forEach(el => observer.observe(el))
})

function toggleSoftSkill(index: number) {
  softSkills.value[index].checked = !softSkills.value[index].checked
}
</script>

<template>
  <div class="portfolio-container">
    <!-- Navbar -->
    <header class="navbar">
      <div class="nav-content">
        <a href="#" class="brand">AZAM<span class="dot">.</span></a>
        
        <nav class="nav-links">
          <a href="#about" class="nav-link">Tentang</a>
          <a href="#skills" class="nav-link">Keahlian</a>
          <a href="#projects" class="nav-link">Projek</a>
          <a href="#experience" class="nav-link">Pengalaman</a>
          <a href="#education" class="nav-link">Pendidikan</a>
        </nav>
        
        <a href="#contact" class="neo-button neo-button-white contact-cta">Hubungi Saya</a>
      </div>
    </header>

    <!-- Hero Section -->
    <section class="hero-section">
      <div class="hero-grid">
        <div class="hero-info scroll-reveal active">
          <div class="badge-container">
            <span class="neo-badge">✨ Web Developer & Content Creator</span>
          </div>
          <h1 class="hero-name">Muhamad Khoirul Azam</h1>
          <p class="hero-titles">Web Developer • Content Creator • Videografer</p>
          <p class="hero-desc">
            Saya adalah lulusan SMK Mahaputra Cerdas Utama jurusan PPLG. 
            Memiliki pengalaman magang sebagai Videografer dan Content Creator di PT Golden Aroma Food Indonesia, 
            serta minat mendalam dalam pengembangan web modern dan media kreatif.
          </p>

          <div class="social-links-row">
            <a href="mailto:arulariel06@gmail.com" class="social-icon-btn email" title="Email">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
            </a>
            <a href="https://wa.me/628818255061" target="_blank" class="social-icon-btn whatsapp" title="WhatsApp">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            </a>
            <a href="https://instagram.com/Xwhozz" target="_blank" class="social-icon-btn instagram" title="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
          </div>

          <div class="hero-actions">
            <a href="#projects" class="neo-button">Lihat Portofolio</a>
            <a href="#contact" class="neo-button neo-button-yellow">Hubungi Saya</a>
          </div>
        </div>

        <div class="hero-image-container scroll-reveal active">
          <div class="profile-card">
            <img src="/_assets/media/93d951cedb4d94d60b1f9238c9c67f3c.png" alt="Muhamad Khoirul Azam" class="profile-image" />
            <div class="profile-title">M. Khoirul Azam</div>
          </div>
        </div>
      </div>
    </section>

    <!-- About Section -->
    <section id="about" class="section scroll-reveal">
      <h2 class="section-title"><span class="text-stroke">TENTANG</span> SAYA</h2>
      <div class="about-grid">
        <div class="neo-card about-desc-card">
          <h3 class="card-subtitle">Halo, Saya Azam!</h3>
          <p>
            Saya merupakan lulusan SMK jurusan Pengembangan Perangkat Lunak dan Gim (PPLG) dengan bekal kemampuan di bidang pengembangan web. 
            Selain pemrograman, saya memiliki ketertarikan kuat dalam pembuatan konten visual dan pengeditan video.
          </p>
          <p class="mt-4">
            Melalui pengalaman magang di PT Golden Aroma Food Indonesia, saya mengasah kemampuan memproduksi video promosi kreatif dan mengelola 
            media sosial perusahaan sembari berkontribusi dalam pembuatan website company profile perusahaan.
          </p>
        </div>

        <div class="about-details-grid">
          <div class="neo-card details-card flex-card neo-card-hover">
            <div class="icon-wrap bg-blue">📍</div>
            <div>
              <h4>Lokasi</h4>
              <p>Bandung, Indonesia</p>
            </div>
          </div>
          <div class="neo-card details-card flex-card neo-card-hover">
            <div class="icon-wrap bg-yellow">🎓</div>
            <div>
              <h4>Pendidikan</h4>
              <p>SMK Mahaputra Cerdas Utama (PPLG)</p>
            </div>
          </div>
          <div class="neo-card details-card flex-card neo-card-hover">
            <div class="icon-wrap bg-green">💼</div>
            <div>
              <h4>Minat Karir</h4>
              <p>Web Developer & Content Creator</p>
            </div>
          </div>
          <div class="neo-card details-card flex-card neo-card-hover">
            <div class="icon-wrap bg-purple">🚀</div>
            <div>
              <h4>Status</h4>
              <p>Tersedia untuk Kerja/Magang</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Skills Section -->
    <section id="skills" class="section scroll-reveal">
      <h2 class="section-title"><span class="text-stroke">KEAHLIAN</span> & TOOLS</h2>
      <div class="skills-grid">
        <!-- Hard Skills -->
        <div class="neo-card hard-skills-card">
          <h3 class="skills-header">Hard Skills</h3>
          
          <div class="skills-category">
            <h4>Web Development</h4>
            <div class="badge-group">
              <span class="skill-tag">HTML</span>
              <span class="skill-tag">CSS</span>
              <span class="skill-tag">PHP</span>
              <span class="skill-tag">Bootstrap</span>
            </div>
          </div>

          <div class="skills-category">
            <h4>Creative Media</h4>
            <div class="badge-group">
              <span class="skill-tag media-tag">Content Creator</span>
              <span class="skill-tag media-tag">Videography</span>
              <span class="skill-tag media-tag">Video Editing</span>
            </div>
          </div>

          <div class="skills-category">
            <h4>Software & Tools</h4>
            <div class="badge-group">
              <span class="skill-tag tool-tag">Canva</span>
              <span class="skill-tag tool-tag">CapCut</span>
              <span class="skill-tag tool-tag">VS Code</span>
              <span class="skill-tag tool-tag">Microsoft Office</span>
            </div>
          </div>
        </div>

        <!-- Soft Skills (Interactive List) -->
        <div class="neo-card soft-skills-card">
          <h3 class="skills-header">Soft Skills</h3>
          <p class="skills-tip">Klik pada elemen untuk memverifikasi skill!</p>
          <div class="soft-skills-list">
            <div 
              v-for="(skill, index) in softSkills" 
              :key="index"
              class="soft-skill-item"
              :class="{ checked: skill.checked }"
              @click="toggleSoftSkill(index)"
            >
              <div class="checkbox-box">
                <svg v-if="skill.checked" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" class="check-icon"><polyline points="20 6 9 17 4 12"/></svg>
              </div>
              <span class="soft-skill-text">{{ skill.name }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Projects Section -->
    <section id="projects" class="section scroll-reveal">
      <h2 class="section-title"><span class="text-stroke">GALERI</span> PROJEK</h2>
      
      <!-- Category Filter Tabs -->
      <div class="filter-tabs">
        <button 
          class="filter-btn" 
          :class="{ active: activeCategory === 'all' }"
          @click="setCategory('all')"
        >
          Semua Projek
        </button>
        <button 
          class="filter-btn" 
          :class="{ active: activeCategory === 'web' }"
          @click="setCategory('web')"
        >
          Web & UI/UX
        </button>
        <button 
          class="filter-btn" 
          :class="{ active: activeCategory === 'media' }"
          @click="setCategory('media')"
        >
          Media & Video
        </button>
      </div>

      <!-- Projects Grid -->
      <div class="projects-grid">
        <div 
          v-for="project in filteredProjects" 
          :key="project.id"
          class="neo-card project-card neo-card-hover"
        >
          <div class="project-img-wrapper">
            <img :src="project.img" :alt="project.title" class="project-img" />
          </div>
          <div class="project-details">
            <div class="project-tags">
              <span 
                v-for="tag in project.tags" 
                :key="tag" 
                class="project-tag"
              >
                {{ tag }}
              </span>
            </div>
            <h3 class="project-title">{{ project.title }}</h3>
            <p class="project-desc">{{ project.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Experience Section -->
    <section id="experience" class="section scroll-reveal">
      <h2 class="section-title"><span class="text-stroke">PENGALAMAN</span> MAGANG</h2>
      
      <div class="experience-block">
        <div class="neo-card experience-card">
          <div class="experience-header">
            <div class="exp-role-wrap">
              <span class="neo-badge">PKL / Magang</span>
              <h3 class="experience-role">Videografer & Content Creator</h3>
            </div>
            <div class="experience-meta">
              <h4 class="company-name">PT Golden Aroma Food Indonesia (GAFI)</h4>
              <span class="exp-period">Januari 2026 – April 2026</span>
            </div>
          </div>
          
          <div class="experience-content-grid">
            <div class="experience-text">
              <h4 class="tasks-title">Tugas & Kontribusi Utama:</h4>
              <ul class="tasks-list">
                <li>Membuat konsep dan memproduksi konten promosi untuk media sosial perusahaan.</li>
                <li>Menjadi videografer internal untuk mendokumentasikan kegiatan kantor serta kebutuhan branding.</li>
                <li>Mengedit video menggunakan aplikasi CapCut untuk diunggah di platform sosial.</li>
                <li>Membantu merancang dan menyusun website company profile perusahaan menggunakan HTML, CSS, PHP, dan Bootstrap.</li>
              </ul>
            </div>
            
            <div class="experience-media-wrap">
              <div class="image-frame">
                <img src="/_assets/media/085caeaa132bba09d6d63e5c1cc48645.jpg" alt="Dokumentasi Magang GAFI" class="exp-img" />
                <div class="frame-label">Dokumentasi Magang GAFI</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Education Section -->
    <section id="education" class="section scroll-reveal">
      <h2 class="section-title"><span class="text-stroke">RIWAYAT</span> PENDIDIKAN</h2>
      
      <div class="education-grid">
        <div class="neo-card education-card">
          <div class="edu-icon">🏫</div>
          <h3 class="school-name">SMK Mahaputra Cerdas Utama</h3>
          <p class="edu-major">Pengembangan Perangkat Lunak dan Gim (PPLG)</p>
          <span class="edu-year">Tahun Ajaran 2023 – 2026</span>
          
          <div class="education-highlights">
            <h4>Pencapaian Utama:</h4>
            <ul class="highlights-list">
              <li>Berhasil merancang dan merakit alat sensor kelembapan tanah berbasis IoT (Internet of Things).</li>
              <li>Membuat beberapa website fungsional hasil karya mandiri untuk tugas dan proyek mandiri.</li>
              <li>Mempelajari dasar desain grafis untuk pembuatan media publikasi berskala kecil.</li>
              <li>Menguasai dasar-dasar pemrograman web (HTML, CSS, PHP).</li>
            </ul>
          </div>
        </div>

        <div class="edu-photos-column">
          <div class="edu-photos-grid">
            <div class="neo-card photo-card neo-card-hover">
              <img src="/_assets/media/a1364100541b7806b2ec890e72b4812e.png" alt="Project 1" class="edu-photo" />
            </div>
            <div class="neo-card photo-card neo-card-hover">
              <img src="/_assets/media/56acdcb1678d5ce3afff19c59a2a2350.png" alt="Project 2" class="edu-photo" />
            </div>
            <div class="neo-card photo-card neo-card-hover">
              <img src="/_assets/media/b0cf7079d7a09fa618713faa005f7a79.png" alt="Project 3" class="edu-photo" />
            </div>
            <div class="neo-card photo-card neo-card-hover">
              <img src="/_assets/media/565a9fdb48dd32e68e76ba0386a98455.png" alt="Project 4" class="edu-photo" />
            </div>
          </div>
          <div class="gallery-footer-tag">Dokumentasi Karya SMK Mahaputra</div>
        </div>
      </div>
    </section>

    <!-- Contact & Footer Section -->
    <section id="contact" class="section scroll-reveal">
      <h2 class="section-title"><span class="text-stroke">KONTAK</span> DETAILS</h2>
      
      <div class="contact-grid">
        <div class="neo-card contact-info-card">
          <h3>Mari Terkoneksi!</h3>
          <p>Silakan hubungi saya melalui jalur komunikasi berikut untuk peluang kerja, magang, atau kolaborasi kreatif lainnya.</p>
          
          <div class="contact-links-list">
            <a href="mailto:arulariel06@gmail.com" class="contact-link-item neo-card-hover">
              <span class="icon">📧</span>
              <div class="info">
                <span class="label">Email</span>
                <span class="val">arulariel06@gmail.com</span>
              </div>
            </a>

            <a href="https://wa.me/628818255061" target="_blank" class="contact-link-item neo-card-hover">
              <span class="icon">📱</span>
              <div class="info">
                <span class="label">WhatsApp</span>
                <span class="val">+62 881 8255 061</span>
              </div>
            </a>

            <a href="https://instagram.com/Xwhozz" target="_blank" class="contact-link-item neo-card-hover">
              <span class="icon">📷</span>
              <div class="info">
                <span class="label">Instagram</span>
                <span class="val">@Xwhozz</span>
              </div>
            </a>
          </div>
        </div>

        <div class="neo-card closing-card">
          <div class="closing-wrap">
            <h2 class="closing-title">Sekian, Terimakasih!</h2>
            <p class="closing-desc">Terimakasih telah meluangkan waktu untuk mengunjungi halaman portofolio saya. Semoga kita dapat berkolaborasi bersama.</p>
            <div class="decor-stamp">AZAM.</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer Copyright -->
    <footer class="main-footer">
      <p>&copy; 2026 Muhamad Khoirul Azam. All rights reserved. Built with Nuxt and Neobrutalism UI.</p>
    </footer>
  </div>
</template>

<style scoped>
.portfolio-container {
  max-width: 100vw;
  overflow-x: hidden;
}

/* Navbar styles */
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: var(--bg-color);
  border-bottom: var(--neo-border-width) solid var(--border-color);
  padding: 1rem 1.5rem;
}
.nav-content {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.brand {
  font-family: var(--font-display);
  font-weight: 900;
  font-size: 1.8rem;
  color: var(--text-dark);
  text-decoration: none;
  letter-spacing: -1px;
}
.brand .dot {
  color: var(--primary-orange);
}
.nav-links {
  display: flex;
  gap: 2rem;
}
.nav-link {
  font-family: var(--font-display);
  font-weight: 700;
  color: var(--text-dark);
  text-decoration: none;
  font-size: 0.95rem;
  padding: 0.25rem 0;
  border-bottom: 2px solid transparent;
  transition: border-color 0.15s ease;
}
.nav-link:hover {
  border-color: var(--border-color);
}
.contact-cta {
  font-size: 0.9rem;
  padding: 0.5rem 1rem;
}

/* Hero Section */
.hero-section {
  max-width: 1200px;
  margin: 0 auto;
  padding: 6rem 1.5rem 4rem;
}
.hero-grid {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 4rem;
  align-items: center;
}
.hero-name {
  font-size: clamp(2.5rem, 5vw, 4.5rem);
  line-height: 1.1;
  letter-spacing: -2px;
  margin-top: 1rem;
  margin-bottom: 0.5rem;
}
.hero-titles {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(1.1rem, 2vw, 1.5rem);
  background-color: var(--primary-blue);
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border: 2px solid var(--border-color);
  box-shadow: 2px 2px 0px var(--border-color);
  border-radius: var(--radius-sm);
  margin-bottom: 1.5rem;
}
.hero-desc {
  font-size: 1.1rem;
  color: var(--text-muted);
  max-width: 600px;
  margin-bottom: 2rem;
}
.social-links-row {
  display: flex;
  gap: 1rem;
  margin-bottom: 2.5rem;
}
.social-icon-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border: var(--neo-border-width) solid var(--border-color);
  box-shadow: 3px 3px 0px var(--border-color);
  border-radius: var(--radius-sm);
  color: var(--text-dark);
  cursor: pointer;
  transition: all 0.15s ease;
}
.social-icon-btn:hover {
  transform: translate(-2px, -2px);
  box-shadow: 5px 5px 0px var(--border-color);
}
.social-icon-btn:active {
  transform: translate(1px, 1px);
  box-shadow: 2px 2px 0px var(--border-color);
}
.social-icon-btn.email { background-color: var(--primary-orange); }
.social-icon-btn.whatsapp { background-color: var(--primary-green); }
.social-icon-btn.instagram { background-color: var(--primary-purple); }

.hero-actions {
  display: flex;
  gap: 1.5rem;
}

/* Hero Profile image */
.hero-image-container {
  display: flex;
  justify-content: center;
}
.profile-card {
  background: white;
  border: var(--neo-border-width) solid var(--border-color);
  box-shadow: var(--neo-shadow-large) var(--neo-shadow-large) 0px 0px var(--border-color);
  border-radius: var(--radius-lg);
  padding: 1.25rem;
  width: 100%;
  max-width: 360px;
  transform: rotate(-2deg);
  transition: transform 0.25s ease;
}
.profile-card:hover {
  transform: rotate(0deg) scale(1.02);
}
.profile-image {
  width: 100%;
  height: auto;
  border: var(--neo-border-width) solid var(--border-color);
  border-radius: var(--radius-md);
  aspect-ratio: 2/3;
  object-fit: cover;
  background-color: var(--primary-blue);
}
.profile-title {
  text-align: center;
  font-family: var(--font-display);
  font-weight: 900;
  font-size: 1.4rem;
  margin-top: 1rem;
}

/* Section Title */
.section-title {
  font-size: clamp(2rem, 4vw, 3rem);
  letter-spacing: -1px;
  margin-bottom: 3rem;
  display: inline-block;
  border-bottom: 4px solid var(--primary-blue);
  padding-bottom: 0.5rem;
}

/* About Section */
.about-grid {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 3rem;
}
.about-desc-card {
  display: flex;
  flex-direction: column;
  justify-content: center;
  font-size: 1.1rem;
}
.card-subtitle {
  font-size: 1.75rem;
  margin-bottom: 1rem;
}
.mt-4 {
  margin-top: 1rem;
}
.about-details-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}
.details-card {
  padding: 1.25rem;
  display: flex;
  gap: 1rem;
  align-items: center;
}
.icon-wrap {
  font-size: 2rem;
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid var(--border-color);
  border-radius: var(--radius-sm);
  flex-shrink: 0;
}
.icon-wrap.bg-blue { background-color: var(--primary-blue); }
.icon-wrap.bg-yellow { background-color: var(--primary-yellow); }
.icon-wrap.bg-green { background-color: var(--primary-green); }
.icon-wrap.bg-purple { background-color: var(--primary-purple); }
.details-card h4 {
  font-size: 1.1rem;
  margin-bottom: 0.15rem;
}
.details-card p {
  font-size: 0.9rem;
  color: var(--text-muted);
}

/* Skills Section */
.skills-grid {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 3rem;
}
.skills-header {
  font-size: 1.75rem;
  margin-bottom: 1.5rem;
  border-bottom: 2px solid var(--border-color);
  padding-bottom: 0.5rem;
}
.skills-category {
  margin-bottom: 1.5rem;
}
.skills-category h4 {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.1rem;
  margin-bottom: 0.75rem;
}
.badge-group {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}
.skill-tag {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.9rem;
  padding: 0.4rem 1rem;
  background-color: var(--primary-blue);
  color: var(--text-dark);
  border: 2px solid var(--border-color);
  border-radius: var(--radius-sm);
  box-shadow: 2px 2px 0px var(--border-color);
  transition: transform 0.1s ease;
}
.skill-tag:hover {
  transform: translateY(-2px);
}
.skill-tag.media-tag { background-color: var(--primary-orange); }
.skill-tag.tool-tag { background-color: var(--primary-yellow); }

/* Soft Skills List */
.skills-tip {
  font-size: 0.85rem;
  color: var(--text-muted);
  font-style: italic;
  margin-top: -1rem;
  margin-bottom: 1.5rem;
}
.soft-skills-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.soft-skill-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.85rem 1.25rem;
  background-color: #ffffff;
  border: 2px solid var(--border-color);
  border-radius: var(--radius-md);
  box-shadow: 3px 3px 0px var(--border-color);
  cursor: pointer;
  user-select: none;
  transition: all 0.15s ease;
}
.soft-skill-item:hover {
  transform: translate(-2px, -2px);
  box-shadow: 5px 5px 0px var(--border-color);
}
.soft-skill-item.checked {
  background-color: var(--primary-green);
}
.checkbox-box {
  width: 24px;
  height: 24px;
  border: 2px solid var(--border-color);
  border-radius: var(--radius-sm);
  background-color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.check-icon {
  color: var(--text-dark);
}
.soft-skill-text {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.05rem;
}

/* Projects Section */
.filter-tabs {
  display: flex;
  gap: 1.5rem;
  margin-bottom: 3rem;
  justify-content: center;
}
.filter-btn {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1rem;
  padding: 0.6rem 1.5rem;
  background-color: #ffffff;
  border: 2px solid var(--border-color);
  border-radius: var(--radius-sm);
  box-shadow: 3px 3px 0px var(--border-color);
  cursor: pointer;
  transition: all 0.15s ease;
}
.filter-btn:hover, .filter-btn.active {
  background-color: var(--primary-blue);
  transform: translate(-2px, -2px);
  box-shadow: 5px 5px 0px var(--border-color);
}
.filter-btn:active {
  transform: translate(1px, 1px);
  box-shadow: 1px 1px 0px var(--border-color);
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 2.5rem;
}
.project-card {
  padding: 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.project-img-wrapper {
  width: 100%;
  height: 200px;
  overflow: hidden;
  border-bottom: var(--neo-border-width) solid var(--border-color);
  background-color: var(--primary-blue);
}
.project-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}
.project-card:hover .project-img {
  transform: scale(1.05);
}
.project-details {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}
.project-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}
.project-tag {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.75rem;
  padding: 0.25rem 0.5rem;
  background-color: var(--primary-purple);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
}
.project-title {
  font-size: 1.3rem;
  margin-bottom: 0.5rem;
  line-height: 1.25;
}
.project-desc {
  font-size: 0.95rem;
  color: var(--text-muted);
}

/* Experience Section */
.experience-block {
  max-width: 1000px;
  margin: 0 auto;
}
.experience-card {
  padding: 2.5rem;
}
.experience-header {
  border-bottom: 2px dashed var(--border-color);
  padding-bottom: 1.5rem;
  margin-bottom: 2rem;
}
.exp-role-wrap {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 0.75rem;
}
.experience-role {
  font-size: 1.8rem;
  letter-spacing: -0.5px;
}
.experience-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}
.company-name {
  font-size: 1.2rem;
  color: var(--text-muted);
}
.exp-period {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1rem;
  background-color: var(--primary-yellow);
  border: 2px solid var(--border-color);
  padding: 0.2rem 0.75rem;
  border-radius: var(--radius-sm);
}
.experience-content-grid {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 2.5rem;
  align-items: center;
}
.tasks-title {
  font-size: 1.2rem;
  margin-bottom: 1rem;
}
.tasks-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}
.tasks-list li {
  position: relative;
  padding-left: 1.75rem;
  font-size: 1.05rem;
}
.tasks-list li::before {
  content: "✔";
  position: absolute;
  left: 0;
  color: var(--primary-green);
  font-weight: 900;
  background-color: white;
  border: 2px solid var(--border-color);
  border-radius: 50%;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.7rem;
}

.experience-media-wrap {
  display: flex;
  justify-content: center;
}
.image-frame {
  background-color: white;
  border: var(--neo-border-width) solid var(--border-color);
  box-shadow: 6px 6px 0px var(--border-color);
  border-radius: var(--radius-md);
  padding: 0.75rem;
  transform: rotate(2deg);
  width: 100%;
  max-width: 320px;
}
.exp-img {
  width: 100%;
  height: auto;
  border: 2px solid var(--border-color);
  border-radius: var(--radius-sm);
  aspect-ratio: 3/4;
  object-fit: cover;
}
.frame-label {
  text-align: center;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.85rem;
  margin-top: 0.5rem;
  color: var(--text-muted);
}

/* Education Section */
.education-grid {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 3rem;
}
.education-card {
  padding: 2.5rem;
  position: relative;
}
.edu-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}
.school-name {
  font-size: 1.8rem;
  margin-bottom: 0.5rem;
}
.edu-major {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.15rem;
  color: var(--text-muted);
  margin-bottom: 0.5rem;
}
.edu-year {
  display: inline-block;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.9rem;
  padding: 0.25rem 0.75rem;
  background-color: var(--primary-blue);
  border: 2px solid var(--border-color);
  border-radius: var(--radius-sm);
  margin-bottom: 2rem;
}
.education-highlights h4 {
  font-size: 1.25rem;
  margin-bottom: 1rem;
}
.highlights-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}
.highlights-list li {
  position: relative;
  padding-left: 1.5rem;
  font-size: 1.05rem;
}
.highlights-list li::before {
  content: "•";
  font-size: 1.5rem;
  position: absolute;
  left: 0;
  top: -4px;
  color: var(--primary-orange);
}

.edu-photos-column {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.edu-photos-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  width: 100%;
}
.photo-card {
  padding: 0.5rem;
  background: white;
}
.edu-photo {
  width: 100%;
  height: 100%;
  aspect-ratio: 4/3;
  object-fit: cover;
  border: 2px solid var(--border-color);
  border-radius: var(--radius-sm);
}
.gallery-footer-tag {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.9rem;
  margin-top: 1rem;
  background-color: var(--primary-purple);
  padding: 0.25rem 1rem;
  border: 2px solid var(--border-color);
  box-shadow: 2px 2px 0px var(--border-color);
  border-radius: var(--radius-sm);
}

/* Contact Details */
.contact-grid {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 3rem;
}
.contact-info-card h3 {
  font-size: 1.75rem;
  margin-bottom: 1rem;
}
.contact-links-list {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  margin-top: 2rem;
}
.contact-link-item {
  background-color: white;
  border: 2px solid var(--border-color);
  box-shadow: 4px 4px 0px var(--border-color);
  border-radius: var(--radius-md);
  padding: 1.25rem;
  display: flex;
  align-items: center;
  gap: 1.5rem;
  text-decoration: none;
  color: var(--text-dark);
}
.contact-link-item .icon {
  font-size: 2.25rem;
  background-color: var(--primary-blue);
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid var(--border-color);
  border-radius: var(--radius-sm);
}
.contact-link-item:nth-child(2) .icon { background-color: var(--primary-green); }
.contact-link-item:nth-child(3) .icon { background-color: var(--primary-orange); }

.contact-link-item .info {
  display: flex;
  flex-direction: column;
}
.contact-link-item .label {
  font-family: var(--font-display);
  font-weight: 900;
  font-size: 0.85rem;
  text-transform: uppercase;
  color: var(--text-muted);
}
.contact-link-item .val {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.25rem;
}

/* Closing Card */
.closing-card {
  background-color: var(--primary-blue);
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 3rem;
  position: relative;
  overflow: hidden;
}
.closing-wrap {
  position: relative;
  z-index: 2;
}
.closing-title {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}
.closing-desc {
  font-size: 1.1rem;
  max-width: 400px;
  margin: 0 auto;
}
.decor-stamp {
  font-family: var(--font-display);
  font-weight: 900;
  font-size: 3rem;
  color: transparent;
  -webkit-text-stroke: 2px rgba(26, 26, 26, 0.15);
  margin-top: 1.5rem;
}

/* Footer style */
.main-footer {
  text-align: center;
  padding: 3rem 1.5rem;
  border-top: var(--neo-border-width) solid var(--border-color);
  background-color: white;
  margin-top: 4rem;
  font-family: var(--font-display);
  font-weight: 700;
  color: var(--text-muted);
}

/* Scroll reveals */
.scroll-reveal {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.6s cubic-bezier(0.165, 0.84, 0.44, 1), transform 0.6s cubic-bezier(0.165, 0.84, 0.44, 1);
}
.scroll-reveal.active {
  opacity: 1;
  transform: translateY(0);
}

/* Responsive breakdowns */
@media (max-width: 968px) {
  .hero-grid {
    grid-template-columns: 1fr;
    gap: 3rem;
    text-align: center;
  }
  .hero-info {
    order: 2;
  }
  .hero-image-container {
    order: 1;
  }
  .hero-desc {
    margin: 0 auto 2rem;
  }
  .social-links-row {
    justify-content: center;
  }
  .hero-actions {
    justify-content: center;
  }
  
  .about-grid, .skills-grid, .education-grid, .contact-grid {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }
  .experience-content-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  .experience-media-wrap {
    order: -1;
  }
  
  .nav-links {
    display: none;
  }
}
</style>
