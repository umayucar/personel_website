import profileImage from "../assets/profile/IMG_4921.jpg";
import jsLogo from "../assets/skills/js.png";
import reactLogo from "../assets/skills/react.png";
import reduxLogo from "../assets/skills/redux.svg";
import nodeLogo from "../assets/skills/node.png";
import vscodeLogo from "../assets/skills/vscode.png";
import figmaLogo from "../assets/skills/figma.png";

import project1 from "../assets/projects/project_1.png";
import project2 from "../assets/projects/project_2.png";

export const data = {
  EN: {
    hero: {
      greeting: "Hi! 👋",

      titleName: "I'm Umay.",

      title:
        "I'm a full-stack developer. I can craft solid and scalable frontend products.",

      titleEnd: "Let's meet!",

      profileImage,

      invite: " Invite me to join your team →",

      socials: [
        {
          name: "Github",
          url: "https://github.com/umayucar",
        },
        {
          name: "LinkedIn",
          url: "https://www.linkedin.com/in/ay%C5%9Feg%C3%BCl-umay-u%C3%A7ar-13746a195/",
        },
      ],

      description: {
        first: "Currently ",
        highlight1: "improving my frontend skills",
        second: " and building ",
        highlight2: "web applications",
        third: " with React.",
      },

      email: "umyucr@hotmail.com",
    },

    skills: {
      title: "Skills",

      items: [
        {
          name: "JAVASCRIPT",
          logo: jsLogo,
        },
        {
          name: "REACT",
          logo: reactLogo,
        },
        {
          name: "REDUX",
          logo: reduxLogo,
        },
        {
          name: "NODE",
          logo: nodeLogo,
        },
        {
          name: "VS CODE",
          logo: vscodeLogo,
        },
        {
          name: "FIGMA",
          logo: figmaLogo,
        },
      ],
    },

    profile: {
      title: "Profile",

      basicTitle: "Basic Information",

      information: [
        {
          label: "Birth Date",
          value: "02.08.2001",
        },
        {
          label: "City",
          value: "İstanbul",
        },
        {
          label: "Education",
          value: "İzmir Bakırçay University - Computer Engineering, 2023",
        },
        {
          label: "Preferred Role",
          value: "Frontend, Full Stack",
        },
      ],

      aboutTitle: "About me",

      about: [
        "I am a Computer Engineering graduate from İzmir Bakırçay University with a strong interest in frontend and full-stack web development.",

        "I enjoy building responsive and user-friendly applications with React, JavaScript and modern web technologies. I am continuously improving my skills and working on projects that combine clean UI with solid functionality.",
      ],
    },

    projects: {
      title: "Projects",
      githubText: "View on Github",
      liveText: "Go to app →",

      items: [
        {
          title: "Frontend Interview Coach",

          description:
            "An AI-powered frontend interview assistant built with React and Google Gemini API. It provides technical explanations, interview tips and code examples through a responsive chat interface.",

          technologies: ["React", "Vite", "Gemini AI", "Tailwind CSS"],

          github: "https://github.com/umayucar/frontend_interview_coach",

          live: "#",

          background: "#DDEBFF",

          image: project1,
        },

        {
          title: "Pizza Ordering App",

          description:
            "A React-based single-page pizza ordering application with routing, form validation, API communication and responsive UI. Built as a sprint challenge to practice React data flow and frontend development.",

          technologies: ["React", "Axios", "React Router", "Reactstrap"],

          github:
            "https://github.com/umayucar/fsweb-s8-bonus-challenge-react-pizza",

          live: "#",

          background: "#DDF6F0",

          image: project2,
        },
      ],
    },

    footer: {
      title: "Let's work together on your next product.",

      titleStart: "Let's ",
      titleHighlight: "work together",
      titleEnd: " on your next product.",

      links: [
        {
          name: "Github",
          url: "https://github.com/umayucar",
        },
        {
          name: "Personal Blog",
          url: "https://medium.com/@umyucr",
        },
        {
          name: "LinkedIn",
          url: "https://www.linkedin.com/in/ay%C5%9Feg%C3%BCl-umay-u%C3%A7ar-13746a195/",
        },
        {
          name: "Email",
          url: "mailto:umyucr@hotmail.com",
        },
      ],
    },
  },

  TR: {
    hero: {
      greeting: "Merhaba! 👋",

      titleName: "Ben Umay.",

      title:
        "Full-stack geliştiriciyim. Sağlam ve ölçeklenebilir frontend projeleri geliştiriyorum.",

      titleEnd: "Hadi tanışalım!",

      profileImage,

      invite: " Ekibinizle birlikte çalışmayı çok isterim →",

      socials: [
        {
          name: "Github",
          url: "https://github.com/umayucar",
        },
        {
          name: "LinkedIn",
          url: "https://www.linkedin.com/in/ay%C5%9Feg%C3%BCl-umay-u%C3%A7ar-13746a195/",
        },
      ],

      description: {
        first: "Şu anda ",
        highlight1: "frontend becerilerimi geliştiriyor,",
        second: " React ile ",
        highlight2: "modern web uygulamaları",
        third: " geliştiriyorum.",
      },

      email: "umyucr@hotmail.com",
    },

    skills: {
      title: "Yetenekler",

      items: [
        {
          name: "JAVASCRIPT",
          logo: jsLogo,
        },
        {
          name: "REACT",
          logo: reactLogo,
        },
        {
          name: "REDUX",
          logo: reduxLogo,
        },
        {
          name: "NODE",
          logo: nodeLogo,
        },
        {
          name: "VS CODE",
          logo: vscodeLogo,
        },
        {
          name: "FIGMA",
          logo: figmaLogo,
        },
      ],
    },

    profile: {
      title: "Profil",

      basicTitle: "Temel Bilgiler",

      information: [
        {
          label: "Doğum Tarihi",
          value: "02.08.2001",
        },
        {
          label: "Şehir",
          value: "İstanbul",
        },
        {
          label: "Eğitim",
          value: "İzmir Bakırçay Üniversitesi - Bilgisayar Mühendisliği, 2023",
        },
        {
          label: "Tercih Ettiğim Rol",
          value: "Frontend, Full Stack",
        },
      ],

      aboutTitle: "Hakkımda",

      about: [
        "İzmir Bakırçay Üniversitesi Bilgisayar Mühendisliği mezunuyum. Frontend ve full-stack web geliştirme alanlarına ilgi duyuyor ve kendimi bu alanlarda sürekli geliştiriyorum.",

        "React, JavaScript ve modern web teknolojilerini kullanarak responsive ve kullanıcı odaklı uygulamalar geliştirmeyi seviyorum. Temiz bir kullanıcı arayüzünü sağlam bir kod yapısıyla birleştiren projeler üzerinde çalışarak kendimi geliştirmeye devam ediyorum.",
      ],
    },

    projects: {
      title: "Projeler",
      githubText: "Github'da Gör",
      liveText: "Uygulamaya Git →",

      items: [
        {
          title: "Frontend Mülakat Koçu",

          description:
            "React ve Google Gemini API kullanılarak geliştirilmiş yapay zeka destekli frontend mülakat asistanı. Teknik açıklamalar, mülakat ipuçları ve kod örnekleri sunan responsive bir sohbet arayüzüne sahiptir.",

          technologies: ["React", "Vite", "Gemini AI", "Tailwind CSS"],

          github: "https://github.com/umayucar/frontend_interview_coach",

          live: "#",

          background: "#DDEBFF",

          image: project1,
        },

        {
          title: "Pizza Sipariş Uygulaması",

          description:
            "Routing, form validasyonu, API iletişimi ve responsive arayüz içeren React tabanlı tek sayfa pizza sipariş uygulaması. React veri akışı ve frontend geliştirme pratiği amacıyla geliştirilmiştir.",

          technologies: ["React", "Axios", "React Router", "Reactstrap"],

          github:
            "https://github.com/umayucar/fsweb-s8-bonus-challenge-react-pizza",

          live: "#",

          background: "#DDF6F0",

          image: project2,
        },
      ],
    },

    footer: {
      title: "Bir sonraki projenizde birlikte çalışalım.",

      titleStart: "Bir sonraki projenizde ",
      titleHighlight: "birlikte",
      titleEnd: " çalışalım.",

      links: [
        {
          name: "Github",
          url: "https://github.com/umayucar",
        },
        {
          name: "Kişisel Blog",
          url: "https://medium.com/@umyucr",
        },
        {
          name: "LinkedIn",
          url: "https://www.linkedin.com/in/ay%C5%9Feg%C3%BCl-umay-u%C3%A7ar-13746a195/",
        },
        {
          name: "E-posta",
          url: "mailto:umyucr@hotmail.com",
        },
      ],
    },
  },
};
