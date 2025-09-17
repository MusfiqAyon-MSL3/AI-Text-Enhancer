document.addEventListener('DOMContentLoaded', function () {
    // Initialize SweetAlert2
    const Toast = Swal.mixin({
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
        didOpen: (toast) => {
            toast.addEventListener('mouseenter', Swal.stopTimer)
            toast.addEventListener('mouseleave', Swal.resumeTimer)
        }
    });

    // Theme switching functionality
    const themeSwitch = document.getElementById('themeSwitch');

    // Check for saved theme preference or respect OS preference
    if (localStorage.getItem('theme') === 'dark' ||
        (window.matchMedia('(prefers-color-scheme: dark)').matches && !localStorage.getItem('theme'))) {
        document.body.classList.add('dark-mode');
        themeSwitch.checked = true;
    }

    themeSwitch.addEventListener('change', function () {
        if (this.checked) {
            document.body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark');
        } else {
            document.body.classList.remove('dark-mode');
            localStorage.setItem('theme', 'light');
        }
    });

    // Language selector functionality - UPDATED
    const languageSelector = document.getElementById('languageSelector');

    // Load saved language preference
    function loadLanguagePreferences() {
        const savedLanguage = localStorage.getItem('selectedLanguage') || 'en';
        languageSelector.value = savedLanguage;
        updatePageLanguage(savedLanguage);
    }

    // Update page content based on selected language
    function updatePageLanguage(language) {
        const translations = {
            'en': {
                // Hero section
                'heroTitle': 'Enhance Your Text with AI',
                'heroText': 'Transform your writing with our powerful AI-powered text enhancement tool. Improve grammar, adjust tone, enhance vocabulary, and more with just a few clicks.',
                'startButton': 'Get Started',

                // Text areas
                'inputPlaceholder': 'Type or paste your text here...',
                'outputPlaceholder': 'Your enhanced text will appear here...',

                // Enhancement options
                'grammar': 'Grammar Correction',
                'tone': 'Tone Adjustment',
                'vocabulary': 'Vocabulary Enhancement',
                'summarize': 'Summarization',

                // Buttons
                'enhanceBtn': 'Enhance Text',
                'clearBtn': 'Clear',
                'copyBtn': 'Copy',
                'saveBtn': 'Save',
                'speakBtn': 'Speak',

                // History
                'historyTitle': 'History',
                'noHistory': 'No history yet. Your enhanced texts will appear here.',
                'clearHistory': 'Clear History',

                // Features
                'featuresTitle': 'Features',
                'grammarDesc': 'Fix grammatical errors and spelling mistakes with advanced AI algorithms.',
                'toneDesc': 'Change the tone of your text from casual to formal or professional to friendly.',
                'vocabularyDesc': 'Replace basic words with more sophisticated alternatives to improve your writing.',
                'summarizeDesc': 'Get concise summaries of longer texts while maintaining the key information.',

                // Pricing
                'pricingTitle': 'Pricing Plans',
                'free': 'Free',
                'pro': 'Pro',
                'enterprise': 'Enterprise',
                'currentPlan': 'Current Plan',
                'upgradeNow': 'Upgrade Now',
                'contactSales': 'Contact Sales',

                // About
                'aboutTitle': 'About AI Text Enhancer',
                'aboutText1': 'AI Text Enhancer is a powerful tool that uses advanced artificial intelligence to improve your writing. Whether you\'re a student, professional, or content creator, our tool helps you create polished, professional text in seconds.',
                'aboutText2': 'Our mission is to make high-quality writing accessible to everyone, regardless of their language skills or background.',

                // Download
                'downloadTitle': 'Download Our App',
                'downloadText': 'Get AI Text Enhancer on all your devices for a seamless experience',
                'downloadBtn': 'Download App'
            },
            'bn': {
                // Hero section
                'heroTitle': 'AI দিয়ে আপনার টেক্সট উন্নত করুন',
                'heroText': 'আমাদের শক্তিশালী AI-চালিত টেক্সট এনহ্যান্সমেন্ট টুল দিয়ে আপনার লেখাকে রূপান্তর করুন। কয়েকটি ক্লিকেই ব্যাকরণ উন্নত করুন, টোন পরিবর্তন করুন, শব্দভান্ডার সমৃদ্ধ করুন এবং আরও অনেক কিছু করুন।',
                'startButton': 'শুরু করুন',

                // Text areas
                'inputPlaceholder': 'এখানে আপনার টেক্সট টাইপ বা পেস্ট করুন...',
                'outputPlaceholder': 'আপনার উন্নত টেক্সট এখানে দেখা যাবে...',

                // Enhancement options
                'grammar': 'ব্যাকরণ সংশোধন',
                'tone': 'টোন সমন্বয়',
                'vocabulary': 'শব্দভান্ডার উন্নয়ন',
                'summarize': 'সারসংক্ষেপ',

                // Buttons
                'enhanceBtn': 'টেক্সট উন্নত করুন',
                'clearBtn': 'পরিষ্কার করুন',
                'copyBtn': 'কপি করুন',
                'saveBtn': 'সেভ করুন',
                'speakBtn': 'পাঠ বলুন',

                // History
                'historyTitle': 'ইতিহাস',
                'noHistory': 'এখনও কোন ইতিহাস নেই। আপনার উন্নত টেক্সটগুলি এখানে দেখা যাবে।',
                'clearHistory': 'ইতিহাস পরিষ্কার করুন',

                // Features
                'featuresTitle': 'বৈশিষ্ট্য',
                'grammarDesc': 'উন্নত AI অ্যালগরিদম দিয়ে ব্যাকরণগত ত্রুটি এবং বানান ভুল সংশোধন করুন।',
                'toneDesc': 'আনুষ্ঠানিক থেকে অনানুষ্ঠানিক বা পেশাদার থেকে বন্ধুত্বপূর্ণ পর্যন্ত আপনার টেক্সটের টোন পরিবর্তন করুন।',
                'vocabularyDesc': 'আপনার লেখা উন্নত করতে প্রাথমিক শব্দগুলিকে আরও পরিশীলিত বিকল্পগুলির সাথে প্রতিস্থাপন করুন।',
                'summarizeDesc': 'মূল তথ্য বজায় রেখে দীর্ঘ টেক্সটের সংক্ষিপ্ত সারাংশ পান।',

                // Pricing
                'pricingTitle': 'মূল্য পরিকল্পনা',
                'free': 'ফ্রি',
                'pro': 'প্রো',
                'enterprise': 'এন্টারপ্রাইজ',
                'currentPlan': 'বর্তমান প্ল্যান',
                'upgradeNow': 'আপগ্রেড করুন',
                'contactSales': 'সেলস সাথে যোগাযোগ',

                // About
                'aboutTitle': 'AI টেক্সট এনহ্যান্সার সম্পর্কে',
                'aboutText1': 'AI টেক্সট এনহ্যান্সার একটি শক্তিশালী টুল যা আপনার লেখাকে উন্নত করতে উন্নত কৃত্রিম বুদ্ধিমত্তা ব্যবহার করে। আপনি একজন শিক্ষার্থী, পেশাদার বা কন্টেন্ট ক্রিয়েটর হোন না কেন, আমাদের টুল আপনাকে পলিশড, পেশাদার টেক্সট সেকেন্ডের মধ্যে তৈরি করতে সহায়তা করে।',
                'aboutText2': 'উচ্চ-গুণমানের লেখা প্রত্যেকের জন্য অ্যাক্সেসযোগ্য করা是我们的 mission, তাদের ভাষার দক্ষতা বা পটভূমি নির্বিশেষে।',

                // Download
                'downloadTitle': 'আমাদের অ্যাপ ডাউনলোড করুন',
                'downloadText': 'একটি নিরবিচ্ছিন্ন অভিজ্ঞতার জন্য আপনার সমস্ত ডিভাইসে AI টেক্সট এনহ্যান্সার পান',
                'downloadBtn': 'অ্যাপ ডাউনলোড করুন'
            },
            'es': {
                'heroTitle': 'Mejora tu Texto con IA',
                'inputPlaceholder': 'Escribe o pega tu texto aquí...',
                // Add more Spanish translations as needed
            },
            'fr': {
                'heroTitle': 'Améliorez votre Texte avec l\'IA',
                'inputPlaceholder': 'Tapez ou collez votre texte ici...',
                // Add more French translations as needed
            },
            'de': {
                'heroTitle': 'Verbessern Sie Ihren Text mit KI',
                'inputPlaceholder': 'Geben Sie Ihren Text hier ein oder fügen Sie ihn ein...',
                // Add more German translations as needed
            }
        };

        // Update all text elements on the page
        const langData = translations[language] || translations['en'];

        // Update hero section
        const heroTitle = document.querySelector('.hero h1');
        const heroText = document.querySelector('.hero p');
        const startButton = document.getElementById('startButton');

        if (heroTitle) heroTitle.textContent = langData.heroTitle;
        if (heroText) heroText.textContent = langData.heroText;
        if (startButton) startButton.innerHTML = `<i class="fas fa-play"></i> ${langData.startButton}`;

        // Update text areas
        const inputText = document.getElementById('inputText');
        const outputText = document.getElementById('outputText');

        if (inputText) inputText.placeholder = langData.inputPlaceholder;
        if (outputText) outputText.placeholder = langData.outputPlaceholder;

        // Update enhancement options
        document.querySelectorAll('.option').forEach(option => {
            const optionType = option.getAttribute('data-option');
            if (langData[optionType]) {
                option.querySelector('span').textContent = langData[optionType];
            }
        });

        // Update buttons
        const enhanceBtn = document.getElementById('enhanceBtn');
        const clearBtn = document.getElementById('clearBtn');
        const copyBtn = document.getElementById('copyBtn');
        const saveBtn = document.getElementById('saveBtn');
        const speakBtn = document.getElementById('speakBtn');

        if (enhanceBtn) enhanceBtn.innerHTML = `<i class="fas fa-magic"></i> ${langData.enhanceBtn}`;
        if (clearBtn) clearBtn.innerHTML = `<i class="fas fa-trash"></i> ${langData.clearBtn}`;
        if (copyBtn) copyBtn.innerHTML = `<i class="fas fa-copy"></i> ${langData.copyBtn}`;
        if (saveBtn) saveBtn.innerHTML = `<i class="fas fa-save"></i> ${langData.saveBtn}`;
        if (speakBtn) speakBtn.innerHTML = `<i class="fas fa-volume-up"></i> ${langData.speakBtn}`;

        // Update history section
        const historyTitle = document.querySelector('.history-panel .card-title');
        const clearHistoryBtn = document.getElementById('clearHistoryBtn');

        if (historyTitle) historyTitle.innerHTML = `<i class="fas fa-history"></i> ${langData.historyTitle}`;
        if (clearHistoryBtn) clearHistoryBtn.innerHTML = `<i class="fas fa-trash"></i> ${langData.clearHistory}`;

        // Update features section
        const featuresTitle = document.querySelector('.features-section .section-title');
        if (featuresTitle) featuresTitle.textContent = langData.featuresTitle;

        // Update feature cards
        document.querySelectorAll('.feature-card').forEach(card => {
            const title = card.querySelector('h3');
            if (title && langData[title.textContent.toLowerCase()]) {
                const description = card.querySelector('p');
                if (description) description.textContent = langData[`${title.textContent.toLowerCase()}Desc`];
            }
        });

        // Update pricing section
        const pricingTitle = document.querySelector('.pricing-section .section-title');
        if (pricingTitle) pricingTitle.textContent = langData.pricingTitle;

        // Update about section
        const aboutTitle = document.querySelector('.about-section .section-title');
        const aboutTexts = document.querySelectorAll('.about-text p');

        if (aboutTitle) aboutTitle.textContent = langData.aboutTitle;
        if (aboutTexts.length >= 1) aboutTexts[0].textContent = langData.aboutText1;
        if (aboutTexts.length >= 2) aboutTexts[1].textContent = langData.aboutText2;

        // Update download section
        const downloadTitle = document.querySelector('.download-section .section-title');
        const downloadText = document.querySelector('.download-section p');
        const downloadBtn = document.getElementById('downloadBtn');

        if (downloadTitle) downloadTitle.textContent = langData.downloadTitle;
        if (downloadText) downloadText.textContent = langData.downloadText;
        if (downloadBtn) downloadBtn.innerHTML = `<i class="fas fa-download"></i> ${langData.downloadBtn}`;
    }

    languageSelector.addEventListener('change', function () {
        const selectedLanguage = this.value;
        localStorage.setItem('selectedLanguage', selectedLanguage);

        Toast.fire({
            icon: 'success',
            title: `Language changed to ${this.options[this.selectedIndex].text}`
        });

        // Update page content with new language
        updatePageLanguage(selectedLanguage);
    });

    // Load language preferences on page load
    loadLanguagePreferences();

    // Navigation active state
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    function setActiveNavLink() {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', setActiveNavLink);

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Start button functionality
    const startButton = document.getElementById('startButton');
    startButton.addEventListener('click', function () {
        document.querySelector('#features').scrollIntoView({
            behavior: 'smooth'
        });
    });

    // Enhancement options selection
    const options = document.querySelectorAll('.option');
    options.forEach(option => {
        option.addEventListener('click', function () {
            this.classList.toggle('active');
        });
    });

    // Text enhancement functionality
    const enhanceBtn = document.getElementById('enhanceBtn');
    const inputText = document.getElementById('inputText');
    const outputText = document.getElementById('outputText');

    // Enhanced text processing with more capabilities
    const enhancementFunctions = {
        grammar: function (text) {
            const corrections = {
                // Common grammatical errors
                '\\bi\\b': 'I',
                "im": "I'm",
                "dont": "don't",
                "wont": "won't",
                "cant": "can't",
                "shouldnt": "shouldn't",
                "couldnt": "couldn't",
                "wouldnt": "wouldn't",
                "isnt": "isn't",
                "arent": "aren't",
                "wasnt": "wasn't",
                "werent": "weren't",
                "havent": "haven't",
                "hasnt": "hasn't",
                "hadnt": "hadn't",
                "doesnt": "doesn't",
                "didnt": "didn't",

                // Common spelling mistakes
                'recieve': 'receive',
                'seperate': 'separate',
                'definately': 'definitely',
                'occured': 'occurred',
                'occurence': 'occurrence',
                'alot': 'a lot',
                'untill': 'until',
            };

            let correctedText = text;
            for (const [error, correction] of Object.entries(corrections)) {
                const regex = new RegExp(error, 'gi');
                correctedText = correctedText.replace(regex, correction);
            }

            // Capitalize first letter of sentences
            correctedText = correctedText.replace(/(^\s*|[.!?]\s+)([a-z])/g, (match, p1, p2) => {
                return p1 + p2.toUpperCase();
            });

            return correctedText;
        },

        tone: function (text) {
            const toneMap = {
                // Make text more professional
                'hello': 'Greetings',
                'hi': 'Hello',
                'hey': 'Hello',
                'thanks': 'Thank you',
                'thx': 'Thank you',
                'thank you': 'I appreciate your assistance',
                'sorry': 'I apologize',
                'my bad': 'That was my mistake',
                'problem': 'issue',
                'fix': 'resolve',
                'buy': 'purchase',
                'cheap': 'affordable',
                'expensive': 'premium',
                'bad': 'suboptimal',
                'good': 'satisfactory',
                'great': 'excellent',
            };

            let enhancedText = text;
            for (const [casual, formal] of Object.entries(toneMap)) {
                const regex = new RegExp('\\b' + casual + '\\b', 'gi');
                enhancedText = enhancedText.replace(regex, formal);
            }

            return enhancedText;
        },

        vocabulary: function (text) {
            const vocabularyEnhancements = {
                'good': ['excellent', 'outstanding', 'superb', 'remarkable'],
                'bad': ['suboptimal', 'unsatisfactory', 'inadequate', 'poor'],
                'big': ['substantial', 'considerable', 'significant', 'large'],
                'small': ['modest', 'limited', 'moderate', 'compact'],
                'important': ['crucial', 'vital', 'essential', 'paramount'],
                'interesting': ['fascinating', 'compelling', 'intriguing', 'captivating'],
                'many': ['numerous', 'multiple', 'abundant', 'copious'],
                'few': ['limited', 'scarce', 'sparse', 'minimal'],
                'easy': ['straightforward', 'effortless', 'simple', 'uncomplicated'],
                'hard': ['challenging', 'difficult', 'demanding', 'arduous'],
            };

            let enhancedText = text;
            for (const [basic, enhancedWords] of Object.entries(vocabularyEnhancements)) {
                const regex = new RegExp('\\b' + basic + '\\b', 'gi');
                enhancedText = enhancedText.replace(regex, () => {
                    return enhancedWords[Math.floor(Math.random() * enhancedWords.length)];
                });
            }

            return enhancedText;
        },

        summarize: function (text) {
            // Simple summarization by extracting key sentences
            const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
            if (sentences.length <= 3) return text;

            // Return first, middle and last sentences for a basic summary
            const firstSentence = sentences[0];
            const middleSentence = sentences[Math.floor(sentences.length / 2)];
            const lastSentence = sentences[sentences.length - 1];

            return `${firstSentence}. ${middleSentence}. ${lastSentence}.`;
        }
    };

    enhanceBtn.addEventListener('click', function () {
        const text = inputText.value.trim();
        if (text === '') {
            Toast.fire({
                icon: 'warning',
                title: 'Please enter some text first'
            });
            return;
        }

        // Show loading state
        const originalText = enhanceBtn.innerHTML;
        enhanceBtn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Processing...';
        enhanceBtn.disabled = true;

        // Simulate AI processing
        setTimeout(() => {
            let enhancedText = text;

            // Apply selected enhancements
            if (document.querySelector('.option[data-option="grammar"].active')) {
                enhancedText = enhancementFunctions.grammar(enhancedText);
            }

            if (document.querySelector('.option[data-option="tone"].active')) {
                enhancedText = enhancementFunctions.tone(enhancedText);
            }

            if (document.querySelector('.option[data-option="vocabulary"].active')) {
                enhancedText = enhancementFunctions.vocabulary(enhancedText);
            }

            if (document.querySelector('.option[data-option="summarize"].active')) {
                enhancedText = enhancementFunctions.summarize(enhancedText);
            }

            outputText.value = enhancedText;
            saveToHistory(text, enhancedText);

            // Reset button
            enhanceBtn.innerHTML = originalText;
            enhanceBtn.disabled = false;

            Toast.fire({
                icon: 'success',
                title: 'Text enhanced successfully'
            });
        }, 1500);
    });

    // Copy functionality
    const copyBtn = document.getElementById('copyBtn');
    copyBtn.addEventListener('click', function () {
        if (outputText.value.trim() === '') {
            Toast.fire({
                icon: 'warning',
                title: 'No text to copy'
            });
            return;
        }

        outputText.select();
        document.execCommand('copy');

        Toast.fire({
            icon: 'success',
            title: 'Text copied to clipboard'
        });
    });

    // Clear functionality
    const clearBtn = document.getElementById('clearBtn');
    clearBtn.addEventListener('click', function () {
        inputText.value = '';
        outputText.value = '';

        Toast.fire({
            icon: 'success',
            title: 'Cleared all text'
        });
    });

    // Save functionality
    const saveBtn = document.getElementById('saveBtn');
    saveBtn.addEventListener('click', function () {
        if (outputText.value.trim() === '') {
            Toast.fire({
                icon: 'warning',
                title: 'No text to save'
            });
            return;
        }

        // Create a blob and download link
        const blob = new Blob([outputText.value], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'enhanced-text.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        Toast.fire({
            icon: 'success',
            title: 'Text saved successfully'
        });
    });

    // Text-to-speech functionality
    const speakBtn = document.getElementById('speakBtn');
    speakBtn.addEventListener('click', function () {
        if (outputText.value.trim() === '') {
            Toast.fire({
                icon: 'warning',
                title: 'No text to speak'
            });
            return;
        }

        if ('speechSynthesis' in window) {
            const speech = new SpeechSynthesisUtterance();
            speech.text = outputText.value;
            speech.volume = 1;
            speech.rate = 1;
            speech.pitch = 1;

            window.speechSynthesis.speak(speech);

            Toast.fire({
                icon: 'success',
                title: 'Reading text aloud'
            });
        } else {
            Toast.fire({
                icon: 'error',
                title: 'Text-to-speech not supported'
            });
        }
    });

    // Download functionality
    const downloadBtn = document.getElementById('downloadBtn');
    const downloadOptions = document.getElementById('downloadOptions');

    downloadBtn.addEventListener('click', function () {
        downloadOptions.classList.toggle('show');
    });

    const downloadButtons = document.querySelectorAll('.download-btn');
    downloadButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            const os = this.getAttribute('data-os');

            Swal.fire({
                title: `Download for ${os}`,
                text: `Your download should start shortly. If not, click the link below.`,
                icon: 'info',
                showCancelButton: true,
                confirmButtonText: 'Download Now',
                cancelButtonText: 'Cancel'
            }).then((result) => {
                if (result.isConfirmed) {
                    // Simulate download based on OS
                    let downloadUrl = '#';
                    let fileName = 'ai-text-enhancer';

                    switch (os) {
                        case 'windows':
                            downloadUrl = 'downloads/ai-text-enhancer-setup.exe';
                            fileName = 'ai-text-enhancer-setup.exe';
                            break;
                        case 'mac':
                            downloadUrl = 'downloads/ai-text-enhancer.dmg';
                            fileName = 'ai-text-enhancer.dmg';
                            break;
                        case 'linux':
                            downloadUrl = 'downloads/ai-text-enhancer.deb';
                            fileName = 'ai-text-enhancer.deb';
                            break;
                        case 'android':
                            downloadUrl = 'downloads/ai-text-enhancer.apk';
                            fileName = 'ai-text-enhancer.apk';
                            break;
                        case 'ios':
                            // iOS requires TestFlight or App Store link
                            window.open('https://testflight.apple.com/join/EXAMPLE', '_blank');
                            Toast.fire({
                                icon: 'info',
                                title: 'Redirecting to TestFlight'
                            });
                            return;
                    }

                    // Create a temporary download link
                    const a = document.createElement('a');
                    a.href = downloadUrl;
                    a.download = fileName;
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);

                    Toast.fire({
                        icon: 'success',
                        title: `Downloading for ${os}`
                    });
                }
            });

            downloadOptions.classList.remove('show');
        });
    });

    // History functionality
    const historyList = document.getElementById('historyList');
    const clearHistoryBtn = document.getElementById('clearHistoryBtn');

    function saveToHistory(original, enhanced) {
        let history = JSON.parse(localStorage.getItem('textHistory')) || [];

        // Add new item to beginning of array
        history.unshift({
            original: original,
            enhanced: enhanced,
            timestamp: new Date().toISOString()
        });

        // Keep only last 10 items
        if (history.length > 10) {
            history = history.slice(0, 10);
        }

        localStorage.setItem('textHistory', JSON.stringify(history));
        loadHistory();
    }

    function loadHistory() {
        const history = JSON.parse(localStorage.getItem('textHistory')) || [];
        historyList.innerHTML = '';

        if (history.length === 0) {
            // Get current language for message
            const currentLang = localStorage.getItem('selectedLanguage') || 'en';
            const noHistoryText = currentLang === 'bn' ?
                'এখনও কোন ইতিহাস নেই। আপনার উন্নত টেক্সটগুলি এখানে দেখা যাবে।' :
                'No history yet. Your enhanced texts will appear here.';

            historyList.innerHTML = `<div class="history-item"><div class="history-text">${noHistoryText}</div></div>`;
            return;
        }

        history.forEach((item, index) => {
            const historyItem = document.createElement('div');
            historyItem.className = 'history-item';

            const date = new Date(item.timestamp);
            const formattedDate = `${date.toLocaleDateString()} ${date.toLocaleTimeString()}`;

            historyItem.innerHTML = `
                <div class="history-text">
                    <div class="original">${item.original.substring(0, 60)}${item.original.length > 60 ? '...' : ''}</div>
                    <div class="timestamp">${formattedDate}</div>
                </div>
                <div class="history-actions">
                    <button class="btn-accent view-history" data-index="${index}">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn-secondary delete-history" data-index="${index}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;

            historyList.appendChild(historyItem);
        });

        // Add event listeners to history action buttons
        document.querySelectorAll('.view-history').forEach(btn => {
            btn.addEventListener('click', function () {
                const index = this.getAttribute('data-index');
                const history = JSON.parse(localStorage.getItem('textHistory')) || [];
                const item = history[index];
                inputText.value = item.original;
                outputText.value = item.enhanced;

                Toast.fire({
                    icon: 'success',
                    title: 'Text loaded from history'
                });
            });
        });

        document.querySelectorAll('.delete-history').forEach(btn => {
            btn.addEventListener('click', function () {
                const index = this.getAttribute('data-index');
                const history = JSON.parse(localStorage.getItem('textHistory')) || [];
                history.splice(index, 1);
                localStorage.setItem('textHistory', JSON.stringify(history));
                loadHistory();

                Toast.fire({
                    icon: 'success',
                    title: 'Item deleted from history'
                });
            });
        });
    }

    clearHistoryBtn.addEventListener('click', function () {
        Swal.fire({
            title: 'Are you sure?',
            text: "This will delete all your history permanently!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#10b981',
            cancelButtonColor: '#ef4444',
            confirmButtonText: 'Yes, delete it!'
        }).then((result) => {
            if (result.isConfirmed) {
                localStorage.removeItem('textHistory');
                loadHistory();

                Swal.fire(
                    'Deleted!',
                    'Your history has been cleared.',
                    'success'
                );
            }
        });
    });

    // Close download options when clicking outside
    document.addEventListener('click', function (event) {
        if (!event.target.closest('#downloadOptions') && !event.target.closest('#downloadBtn')) {
            downloadOptions.classList.remove('show');
        }
    });

    // Social media links
    document.querySelectorAll('.social-link').forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            let url = '';

            if (this.querySelector('.fa-facebook-f')) {
                url = 'https://www.facebook.com/musfiq.ayon.10';
            } else if (this.querySelector('.fa-twitter')) {
                url = 'https://x.com/MusfiqAyon24';
            } else if (this.querySelector('.fa-instagram')) {
                url = 'https://www.instagram.com/ayon.musfiq';
            } else if (this.querySelector('.fa-linkedin-in')) {
                url = 'https://www.linkedin.com/in/musfiqayon10/';
            }

            if (url) {
                window.open(url, '_blank');
            }
        });
    });

    // Pricing functionality
    document.querySelectorAll('.pricing-card button').forEach(button => {
        button.addEventListener('click', function () {
            const plan = this.closest('.pricing-card').querySelector('h3').textContent;
            const isContactSales = this.textContent.includes('Contact Sales') || this.textContent.includes('সেলস সাথে যোগাযোগ');

            if (isContactSales) {
                // Redirect to contact page for enterprise plan
                window.location.href = 'pages/contact.html?plan=enterprise';
            } else {
                // Redirect to payment page for other plans
                window.open('https://buy.stripe.com/test_00g3eZ7SpeJL8eE144', '_blank');

                Toast.fire({
                    icon: 'info',
                    title: `Redirecting to ${plan} payment page`
                });
            }
        });
    });

    // Initial load
    loadHistory();
    setActiveNavLink();
});