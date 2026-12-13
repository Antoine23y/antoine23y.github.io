const navLinks = [
    {
        id: 1,
        name: "Projects",
        type: "finder",
    },
    {
        id: 3,
        name: "Contact",
        type: "contact",
    },
    {
        id: 4,
        name: "Resume",
        type: "resume",
    },
];

const navIcons = [
    {
        id: 1,
        img: "/icons/wifi.svg",
    },
    {
        id: 2,
        img: "/icons/search.svg",
    },
    {
        id: 3,
        img: "/icons/user.svg",
    },
    {
        id: 4,
        img: "/icons/mode.svg",
    },
];

const dockApps = [
    {
        id: "finder",
        name: "Portfolio", // was "Finder"
        icon: "finder.png",
        canOpen: true,
    },
    {
        id: "safari",
        name: "Articles", // was "Safari"
        icon: "safari.png",
        canOpen: true,
    },
    {
        id: "photos",
        name: "Photos", // was "Photos"
        icon: "photos.png",
        canOpen: true,
    },
    {
        id: "contact",
        name: "Contact", // or "Get in touch"
        icon: "contact.png",
        canOpen: true,
    },
    {
        id: "terminal",
        name: "Skills", // was "Terminal"
        icon: "terminal.png",
        canOpen: true,
    },
    {
        id: "trash",
        name: "Trash", // was "Trash"
        icon: "trash.png",
        canOpen: false,
    },
];

const blogPosts = [
    {
        id: 1,
        date: "Started Sep 5th, 2023",
        title:
            "Wilfrid Laurier University",
        image: "/images/blog1.png",
        link: "https://www.wlu.ca/",
    },
    {
        id: 2,
        date: "Related Coursework",
        title: "All my Related Coursework",
        image: "/images/blog2.png",
        link: "https://github.com/Antoine23y?tab=repositories",
    },
    {
        id: 3,
        date: "Github from Classes",
        title: "GitHub Repository from all my Coding Classes",
        image: "/images/blog3.png",
        link: "https://github.com/Antoine23y?tab=repositories",
    },
];

const techStack = [
    {
        category: "Languages",
        items: ["Python", "Java", "JavaScript", "TypeScript", "C/C++", "SQL", "MATLAB", "R"],
    },
    {
        category: "Frontend",
        items: ["React", "Next.js", "HTML5", "CSS3", "Tailwind CSS"],
    },
    {
        category: "Backend",
        items: ["Node.js", "Express.js", "Flask", "REST APIs"],
    },
    {
        category: "Databases",
        items: ["MySQL", "MongoDB"],
    },
    {
        category: "AI & ML",
        items: ["Scikit-learn", "Pandas", "NumPy", "LangChain", "PyTorch"],
    },
    {
        category: "Dev Tools",
        items: ["Git", "GitHub", "GitHub Actions", "Vite", "Selenium"],
    },
];

const socials = [
    {
        id: 1,
        text: "Github",
        icon: "/icons/github.svg",
        bg: "#f4656b",
        link: "https://github.com/Antoine23y",
    },
    {
        id: 2,
        text: "Platform",
        icon: "/icons/atom.svg",
        bg: "#4bcb63",
        link: "https://antoineyoussef.com/",
    },
    {
        id: 3,
        text: "LinkedIn",
        icon: "/icons/linkedin.svg",
        bg: "#05b6f6",
        link: "https://www.linkedin.com/in/antoine-youssef/",
    },
];

const photosLinks = [
    {
        id: 1,
        icon: "/icons/gicon1.svg",
        title: "Library",
    },
    {
        id: 2,
        icon: "/icons/gicon2.svg",
        title: "Memories",
    },
    {
        id: 3,
        icon: "/icons/file.svg",
        title: "Places",
    },
    {
        id: 4,
        icon: "/icons/gicon4.svg",
        title: "People",
    },
    {
        id: 5,
        icon: "/icons/gicon5.svg",
        title: "Favorites",
    },
];

const gallery = [
    {
        id: 1,
        img: "/images/gal1.png",
    },
    {
        id: 2,
        img: "/images/gal2.png",
    },
    {
        id: 3,
        img: "/images/gal3.png",
    },
    {
        id: 4,
        img: "/images/gal4.png",
    },
];

export {
    navLinks,
    navIcons,
    dockApps,
    blogPosts,
    techStack,
    socials,
    photosLinks,
    gallery,
};

const WORK_LOCATION = {
    id: 1,
    type: "work",
    name: "Work",
    icon: "/icons/work.svg",
    kind: "folder",
    children: [
        // Project 1 - FantasyIQ
        {
            id: 8,
            name: "FantasyIQ",
            icon: "/images/folder.png",
            kind: "folder",
            position: "top-10 left-5",
            windowPosition: "top-[15vh] right-10",
            children: [
                {
                    id: 1,
                    name: "FantasyIQ.txt",
                    icon: "/images/txt.png",
                    kind: "file",
                    fileType: "txt",
                    position: "top-5 left-10",
                    description: [
                        "Developing a machine learning-powered NBA fantasy basketball analytics platform to support data-driven drafting and roster management decisions.",
                        "Building data processing pipelines to collect, clean, and transform historical NBA player statistics.",
                        "Engineering predictive features using historical performance, draft information, and player prospect data.",
                        "Training and optimizing Ridge Regression and Random Forest models to forecast player performance across multiple statistical categories.",
                        "Evaluating predictive accuracy using MAE, R², and baseline model comparisons.",
                        "Technologies: Python, Pandas, NumPy, Scikit-learn.",
                        "Status: In active development.",
                    ],
                },
                {
                    id: 2,
                    name: "GitHub",
                    icon: "/images/safari.png",
                    kind: "file",
                    fileType: "url",
                    href: "https://github.com/Antoine23y/FantasyIQ",
                    position: "top-10 right-20",
                },
                {
                    id: 4,
                    name: "Preview.png",
                    icon: "/images/image.png",
                    kind: "file",
                    fileType: "img",
                    position: "top-52 right-80",
                    imageUrl: "/images/fantasyiq.png",
                },
            ],
        },

        // Project 2 - AI Resume Builder
        {
            id: 5,
            name: "AI Resume Builder",
            icon: "/images/folder.png",
            kind: "folder",
            position: "top-10 left-80",
            windowPosition: "top-[15vh] right-50",
            children: [
                {
                    id: 1,
                    name: "Resume Builder.txt",
                    icon: "/images/txt.png",
                    kind: "file",
                    fileType: "txt",
                    position: "top-5 left-10",
                    description: [
                        "Developed a full-stack AI-powered resume builder that enables users to create and customize professional resumes.",
                        "Implemented secure authentication using JWT and bcrypt, including protected routes and role-based access.",
                        "Integrated the OpenAI API to generate and enhance resume content.",
                        "Designed RESTful APIs and managed database operations using MongoDB and Mongoose.",
                        "Built a responsive user interface using React, Redux Toolkit, and Tailwind CSS.",
                        "Implemented file upload and image management functionality using Multer and ImageKit.",
                        "Technologies: React, Redux Toolkit, Node.js, Express.js, MongoDB, OpenAI API, Tailwind CSS.",
                    ],
                },
                {
                    id: 2,
                    name: "GitHub",
                    icon: "/images/safari.png",
                    kind: "file",
                    fileType: "url",
                    href: "https://github.com/Antoine23y/ai_resume_builder",
                    position: "top-10 right-20",
                },
                {
                    id: 4,
                    name: "Preview.png",
                    icon: "/images/image.png",
                    kind: "file",
                    fileType: "img",
                    position: "top-52 right-80",
                    imageUrl: "/images/project-1.png",
                },
            ],
        },

        // Project 3 - Stock Market Predictor
        {
            id: 7,
            name: "Stock Market Predictor",
            icon: "/images/folder.png",
            kind: "folder",
            position: "top-52 left-5",
            windowPosition: "top-[35vh] right-10",
            children: [
                {
                    id: 1,
                    name: "Stock Predictor.txt",
                    icon: "/images/txt.png",
                    kind: "file",
                    fileType: "txt",
                    position: "top-5 left-10",
                    description: [
                        "Developed a machine learning pipeline to predict next-day S&P 500 price movements using historical financial data from Yahoo Finance.",
                        "Engineered time-series features including rolling averages, price ratios, and historical trend indicators.",
                        "Trained a Random Forest classifier to identify patterns in historical market performance.",
                        "Implemented a custom backtesting framework to evaluate predictions on historical data while preventing look-ahead bias.",
                        "Analyzed predictive performance using precision metrics and data visualizations.",
                        "Technologies: Python, Pandas, Scikit-learn, Yahoo Finance, Random Forest.",
                    ],
                },
                {
                    id: 2,
                    name: "GitHub",
                    icon: "/images/safari.png",
                    kind: "file",
                    fileType: "url",
                    href: "https://github.com/Antoine23y/Stock_Price_Prediction_Analysis",
                    position: "top-10 right-20",
                },
                {
                    id: 4,
                    name: "Preview.png",
                    icon: "/images/image.png",
                    kind: "file",
                    fileType: "img",
                    position: "top-52 right-80",
                    imageUrl: "/images/project-3.png",
                },
            ],
        },

        // Project 4 - AI Web Scraper
        {
            id: 6,
            name: "AI Web Scraper",
            icon: "/images/folder.png",
            kind: "folder",
            position: "top-52 left-80",
            windowPosition: "top-[35vh] right-50",
            children: [
                {
                    id: 1,
                    name: "AI Web Scraper.txt",
                    icon: "/images/txt.png",
                    kind: "file",
                    fileType: "txt",
                    position: "top-5 left-10",
                    description: [
                        "Developed an AI-powered web scraping application to extract structured information from dynamic websites.",
                        "Implemented automated browser interactions using Selenium to handle JavaScript-rendered web content.",
                        "Used BeautifulSoup to parse HTML, clean raw data, and prepare content for AI-assisted extraction.",
                        "Integrated Ollama and LangChain to extract user-specified information from unstructured web content.",
                        "Built an interactive Streamlit interface for submitting URLs, defining extraction requirements, and viewing results.",
                        "Technologies: Python, Selenium, BeautifulSoup, LangChain, Ollama, Streamlit.",
                    ],
                },
                {
                    id: 2,
                    name: "GitHub",
                    icon: "/images/safari.png",
                    kind: "file",
                    fileType: "url",
                    href: "https://github.com/Antoine23y/AI-Powered_Web_scraper",
                    position: "top-10 right-20",
                },
                {
                    id: 4,
                    name: "Preview.png",
                    icon: "/images/image.png",
                    kind: "file",
                    fileType: "img",
                    position: "top-52 right-80",
                    imageUrl: "/images/project-2.png",
                },
            ],
        },
    ],
};

const ABOUT_LOCATION = {
    id: 2,
    type: "about",
    name: "About Me",
    icon: "/icons/info.svg",
    kind: "folder",
    children: [
        {
            id: 1,
            name: "me.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-10 left-5",
            imageUrl: "/images/antoine1.jpg",
        },
        {
            id: 2,
            name: "casual-me.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-28 right-72",
            imageUrl: "/images/antoine-2.jpg",
        },
        {
            id: 3,
            name: "conference-me.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-52 left-80",
            imageUrl: "/images/antoine-3.jpeg",
        },
        {
            id: 4,
            name: "about-me.txt",
            icon: "/images/txt.png",
            kind: "file",
            fileType: "txt",
            position: "top-60 left-5",
            subtitle: "Meet the Developer Behind the Code",
            image: "/images/Antoine.jpg",
            description: [
                "Hey! I'm Antoine Youssef, a Computer Science student at Wilfrid Laurier University, graduating in Fall 2027.",
                "I'm passionate about software engineering, artificial intelligence, machine learning, and building technology that solves real-world problems.",
                "My projects range from full-stack applications and AI-powered tools to predictive analytics and data-driven platforms.",
                "I'm currently developing FantasyIQ, a machine learning-powered NBA fantasy basketball analytics platform that combines my interests in technology, data, and sports.",
                "I'm actively seeking internship and new graduate opportunities where I can contribute to meaningful projects, collaborate with talented teams, and continue growing as a developer.",
                "Outside of technology, I enjoy playing basketball, exploring the automotive world, listening to music, and staying active.",
            ],
        },
    ],
};

const RESUME_LOCATION = {
    id: 3,
    type: "resume",
    name: "Resume",
    icon: "/icons/file.svg",
    kind: "folder",
    children: [
        {
            id: 1,
            name: "Resume.pdf",
            icon: "/images/pdf.png",
            kind: "file",
            fileType: "pdf",
            // you can add `href` if you want to open a hosted resume
            // href: "/your/resume/path.pdf",
        },
    ],
};

const TRASH_LOCATION = {
    id: 4,
    type: "trash",
    name: "Trash",
    icon: "/icons/trash.svg",
    kind: "folder",
    children: [
        {
            id: 1,
            name: "trash1.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-10 left-10",
            imageUrl: "/images/trash-1.png",
        },
        {
            id: 2,
            name: "trash2.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-40 left-80",
            imageUrl: "/images/trash-2.png",
        },
    ],
};

export const locations = {
    work: WORK_LOCATION,
    about: ABOUT_LOCATION,
    resume: RESUME_LOCATION,
    trash: TRASH_LOCATION,
};

const INITIAL_Z_INDEX = 1000;

const WINDOW_CONFIG = {
    finder: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    contact: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    resume: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    safari: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    photos: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    terminal: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    txtfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    imgfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
};

export { INITIAL_Z_INDEX, WINDOW_CONFIG };