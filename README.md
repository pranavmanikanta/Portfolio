# 🌟 Polina Pranav Manikanta - Portfolio Website

A modern, interactive portfolio website showcasing my skills as a Full-Stack Web Developer, Machine Learning Enthusiast, and IEEE Published Researcher. Built with cutting-edge web technologies and stunning animations.

![Portfolio Preview](https://img.shields.io/badge/Status-Live-brightgreen) ![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## ✨ Features

### 🎨 **Modern Design & Animations**
- **Interactive 3D Background** powered by Three.js with floating particles
- **Smooth GSAP Animations** with scroll-triggered effects
- **Custom Cursor** with hover interactions
- **Tilt Effects** on cards and images using Vanilla Tilt
- **AOS (Animate On Scroll)** for stunning section transitions
- **Typed.js Integration** for dynamic text animation

### 📱 **Responsive & Accessible**
- Mobile-first responsive design
- ARIA labels for accessibility
- Semantic HTML structure
- Cross-browser compatibility
- Optimized performance with lazy loading

### 🚀 **Interactive Sections**
- **Hero Section** with animated typing effect
- **About Me** with professional summary
- **Projects Gallery** showcasing key work including IEEE published research
- **Skills Section** with animated progress bars
- **Certificates** with downloadable PDFs
- **Contact Form** with multiple communication options

### 📞 **Advanced Contact System**
- **Direct WhatsApp Integration** - Instant messaging with pre-filled form data
- **EmailJS Integration** - Send emails directly from the website
- **Form Validation** with real-time error handling
- **Multiple Contact Methods** - Choose between email or WhatsApp
- **Fallback Systems** - Gmail backup if EmailJS fails

## 🛠️ Technologies Used

### Core Technologies
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with flexbox/grid
- **JavaScript (ES6+)** - Interactive functionality

### Libraries & Frameworks
- **Three.js (r134)** - 3D graphics and particle system
- **GSAP 3.11.5** - High-performance animations
- **ScrollTrigger** - Scroll-based animations
- **AOS 2.3.4** - Animate on scroll library
- **Typed.js 2.0.12** - Text typing animation
- **Vanilla Tilt 1.7.2** - 3D tilt effect
- **EmailJS** - Client-side email sending
- **Font Awesome 6.4.0** - Icons

### Fonts
- **Poppins** - Main typography
- **Orbitron** - Accent font for tech elements

## 📁 Project Structure

```
portfolio/
│
├── index.html              # Main HTML file
├── p1.css                 # Stylesheet (referenced but not included)
├── assets/
│   ├── images/
│   │   ├── mypic22.jpg    # Profile picture
│   │   ├── tree detectiom.jpg # IEEE certificate image
│   │   ├── META.jpg       # Meta certification
│   │   ├── NASA.jpg       # NASA participation
│   │   ├── java nptel.jpg # NPTEL Java cert
│   │   ├── java.jpg       # Infosys Java cert
│   │   └── python fsd.jpg # Python FSD cert
│   └── documents/
│       ├── polinapranav.pdf      # Resume
│       ├── tree detectiom.pdf    # IEEE certificate
│       ├── META.pdf             # Meta certification
│       ├── Programming In Java (1).pdf # NPTEL cert
│       ├── java.pdf             # Infosys cert
│       └── python fsd.pdf       # Python FSD cert
└── README.md              # This file
```

## 🚀 Quick Start

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Web server (for local development) - optional but recommended

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/pranavmanikanta/portfolio.git
   cd portfolio
   ```

2. **Set up EmailJS (Optional)**
   - Create account at [EmailJS](https://www.emailjs.com/)
   - Replace `YOUR_PUBLIC_KEY`, `YOUR_SERVICE_ID`, and `YOUR_TEMPLATE_ID` in the JavaScript code
   - Configure email template with parameters: `from_name`, `from_email`, `message`, `to_name`, `to_email`

3. **Update Contact Information**
   - Replace WhatsApp number `916281625324` with your number
   - Update email address `pranavmanikantapsnaidu@gmail.com`
   - Modify social media links in the footer

4. **Add Your CSS File**
   - Create `p1.css` file with your custom styles
   - The HTML references this file but it's not included in the provided code

5. **Run the Website**
   ```bash
   # Option 1: Simple HTTP server (Python)
   python -m http.server 8000
   
   # Option 2: Node.js http-server
   npx http-server
   
   # Option 3: Live Server (VS Code Extension)
   # Right-click index.html > "Open with Live Server"
   ```

6. **Open in Browser**
   - Navigate to `http://localhost:8000` (or your server address)

## ⚙️ Configuration

### EmailJS Setup
1. Create templates with these variables:
   - `{{from_name}}` - Sender's name
   - `{{from_email}}` - Sender's email
   - `{{message}}` - Message content
   - `{{to_name}}` - Your name
   - `{{to_email}}` - Your email

2. Update JavaScript configuration:
   ```javascript
   emailjs.init("your_public_key_here");
   emailjs.send('your_service_id', 'your_template_id', templateParams)
   ```

### WhatsApp Integration
Update the phone number in the `openWhatsApp()` function:
```javascript
const url = `https://wa.me/YOUR_PHONE_NUMBER?text=${encodeURIComponent(text)}`;
```

### Customization
- **Colors**: Modify CSS variables for theme colors
- **Content**: Update text content in HTML sections
- **Images**: Replace images in the assets folder
- **Animations**: Adjust GSAP timing and effects
- **Skills**: Update skill percentages and add new skills

## 📊 Performance Features

- **Lazy Loading** for images
- **Optimized Assets** with CDN links
- **Smooth Animations** with hardware acceleration
- **Responsive Images** for different screen sizes
- **Minified Dependencies** for faster loading

## 🎯 Key Sections

### 1. Hero Section
- Animated background with Three.js particles
- Typing animation showcasing roles
- Call-to-action buttons

### 2. About Me
- Professional summary
- Profile image with tilt effect
- Direct link to projects

### 3. Projects
- Featured projects with hover effects
- External links to live demos/papers
- Responsive grid layout

### 4. Skills
- Animated progress bars
- Technology proficiency levels
- Scroll-triggered animations

### 5. Certificates
- Downloadable certificate PDFs
- Interactive card design
- Professional achievements

### 6. Contact
- Multiple contact methods
- Real-time form validation
- Direct WhatsApp/Email integration

## 🌐 Browser Support

- ✅ Chrome 60+
- ✅ Firefox 60+
- ✅ Safari 12+
- ✅ Edge 79+
- ⚠️ IE 11 (limited support)

## 📱 Mobile Optimization

- Touch-friendly interactions
- Responsive breakpoints
- Optimized animations for mobile
- Accessible navigation menu

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Polina Pranav Manikanta**
- 🌐 Website: [Portfolio](https://pranavmanikanta.github.io/portfolio)
- 💼 LinkedIn: [polina-pranav-manikanta](https://www.linkedin.com/in/polina-pranav-manikanta-621921282)
- 🐙 GitHub: [@pranavmanikanta](https://github.com/pranavmanikanta)
- 🐦 Twitter: [@pranav_manikant](https://x.com/pranav_manikant)
- 📧 Email: pranavmanikantapsnaidu@gmail.com

## 🙏 Acknowledgments

- **Three.js** community for amazing 3D graphics
- **GSAP** for powerful animation capabilities
- **EmailJS** for client-side email functionality
- **Font Awesome** for beautiful icons
- **Google Fonts** for typography
- **AOS Library** for scroll animations

## 📈 Future Enhancements

- [ ] Dark/Light theme toggle
- [ ] Blog section with CMS integration
- [ ] Multi-language support
- [ ] Progressive Web App (PWA) features
- [ ] Analytics dashboard
- [ ] SEO optimization improvements
- [ ] Performance monitoring

---

⭐ **Star this repository if you found it helpful!**

Made with ❤️ by [Polina Pranav Manikanta](https://github.com/pranavmanikanta)
