// Настройки био — всё меняется в одном этом файле.

window.BIO_CONFIG = {
  // Заголовок вкладки браузера и его анимация
  pageTitle: "Crudel",
  animateTitle: true,

  // Экран входа
  entry: {
    enabled: true,
    text: "Click To Enter",
  },

  // Хедер карточки: баннер, аватарка, никнейм и описание
  profile: {
    nickname: "Crudel",
    description: "Holy vibecoded.",
    avatar: "assets/avatar.jpg",
    banner: "assets/banner.gif",
  },

  // 4 кнопки-ссылки снизу карточки
  links: [
    {
      name: "Steam",
      icon: "steam",
      url: "https://steamcommunity.com/id/Someer/",
    },
    {
      name: "Redux Visuals",
      icon: "telegram",
      url: "https://t.me/reduxvisuals",
    },
    {
      name: "Discord",
      icon: "discord",
      url: "https://discord.com/users/1489610193724637215",
    },
    {
      name: "Github",
      icon: "github",
      url: "https://github.com/Cruwlx",
    },
  ],

  // Фоновая музыка и плеер под карточкой био
  music: {
    enabled: true,
    title: "injury",
    artist: "",
    src: "assets/Isaak-Kaasi-Swingin_-Spathiphyllums.mp3",
    cover: "assets/artworks-000178370153-ap5bcp-t500x500.png",
    volume: 0.35, // Начальная громкость (от 0 до 1)
  },

  // 3D-наклон карточки в сторону курсора и фон
  theme: {
    tiltMaxAngle: 22,       // Максимальный угол 3D-наклона (в градусах)
    tiltPerspective: 700,   // Глубина перспективы (меньше = заметнее 3D)
    particles: true,        // Лёгкие минималистичные точки на фоне
  },
};
