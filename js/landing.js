(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* =========================================================================
     1. EXACT ROUTES DATA (Synced with app.html)
     ========================================================================= */
  const ROUTES = [
    {
      id: 'jal-phg',
      code: 'PB-08-BT-402',
      totalKm: 22.0,
      baseSpeedKmh: 42,
      name: { en: 'Jalandhar – Phagwara', hi: 'जालंधर – फगवाड़ा' },
      tagline: {
        en: 'Busy education & commuter corridor along NH-44 connecting Jalandhar City to Phagwara.',
        hi: 'जालंधर और फगवाड़ा को जोड़ने वाला व्यस्त NH-44 छात्र और दैनिक यात्री रूट।'
      },
      stops: [
        { id: 'jp1', km: 0.0,  x: 78,  y: 250, lat: 31.3157, lng: 75.5939, name: { en: 'Jalandhar Bus Stand', hi: 'जालंधर बस स्टैंड' } },
        { id: 'jp2', km: 4.5,  x: 195, y: 165, lat: 31.3110, lng: 75.6350, name: { en: 'Rama Mandi Chowk', hi: 'रामा मंडी चौक' } },
        { id: 'jp3', km: 7.8,  x: 315, y: 215, lat: 31.2915, lng: 75.6615, name: { en: 'PAP Chowk / Haveli', hi: 'पीएपी चौक / हवेली' } },
        { id: 'jp4', km: 13.2, x: 450, y: 120, lat: 31.2554, lng: 75.7058, name: { en: 'Chaheru (LPU Gate)', hi: 'चहेरू (एलपीयू गेट)' } },
        { id: 'jp5', km: 16.8, x: 565, y: 195, lat: 31.2380, lng: 75.7360, name: { en: 'Chiheru Bridge', hi: 'चिहेरू पुल' } },
        { id: 'jp6', km: 22.0, x: 682, y: 135, lat: 31.2149, lng: 75.7708, name: { en: 'Phagwara Bus Stand', hi: 'फगवाड़ा बस स्टैंड' } }
      ]
    },
    {
      id: 'phg-ldh',
      code: 'PB-10-BT-219',
      totalKm: 38.0,
      baseSpeedKmh: 46,
      name: { en: 'Phagwara – Ludhiana', hi: 'फगवाड़ा – लुधियाना' },
      tagline: {
        en: 'Inter-city highway stretch spanning Goraya, Phillaur, Sutlej Toll, and Ludhiana ISBT.',
        hi: 'गोराया, फिल्लौर, सतलुज टोल और लुधियाना आईएसबीटी को जोड़ने वाला इंटर-सिटी हाईवे रूट।'
      },
      stops: [
        { id: 'pl1', km: 0.0,  x: 72,  y: 115, lat: 31.2149, lng: 75.7708, name: { en: 'Phagwara Bus Stand', hi: 'फगवाड़ा बस स्टैंड' } },
        { id: 'pl2', km: 11.5, x: 205, y: 210, lat: 31.1208, lng: 75.7787, name: { en: 'Goraya Market', hi: 'गोराया मार्केट' } },
        { id: 'pl3', km: 21.0, x: 345, y: 155, lat: 31.0163, lng: 75.7882, name: { en: 'Phillaur Bus Stand', hi: 'फिल्लौर बस स्टैंड' } },
        { id: 'pl4', km: 26.5, x: 465, y: 245, lat: 30.9850, lng: 75.7980, name: { en: 'Sutlej Toll / Ladhowal', hi: 'सतलुज टोल / लाडोवाल' } },
        { id: 'pl5', km: 33.0, x: 585, y: 165, lat: 30.9410, lng: 75.8290, name: { en: 'Jalandhar Bypass', hi: 'जालंधर बाईपास' } },
        { id: 'pl6', km: 38.0, x: 690, y: 225, lat: 30.9090, lng: 75.8516, name: { en: 'Ludhiana ISBT', hi: 'लुधियाना आईएसबीटी' } }
      ]
    },
    {
      id: 'jal-nkd',
      code: 'PB-08-BT-108',
      totalKm: 25.0,
      baseSpeedKmh: 38,
      name: { en: 'Jalandhar – Nakodar', hi: 'जालंधर – नकोदर' },
      tagline: {
        en: 'Regional town-to-town connector serving Nakodar Chowk, Khurla Kingra, Lambra, and Kang Sabu.',
        hi: 'नकोदर चौक, खुरला किंगरा, लांबड़ा और कंग साबू को जोड़ने वाला क्षेत्रीय बस कॉरिडोर।'
      },
      stops: [
        { id: 'jn1', km: 0.0,  x: 84,  y: 130, lat: 31.3157, lng: 75.5939, name: { en: 'Jalandhar Bus Stand', hi: 'जालंधर बस स्टैंड' } },
        { id: 'jn2', km: 2.5,  x: 192, y: 185, lat: 31.3195, lng: 75.5740, name: { en: 'Nakodar Chowk', hi: 'नकोदर चौक' } },
        { id: 'jn3', km: 7.0,  x: 315, y: 125, lat: 31.2880, lng: 75.5520, name: { en: 'Khurla Kingra', hi: 'खुरला किंगरा' } },
        { id: 'jn4', km: 12.0, x: 438, y: 225, lat: 31.2686, lng: 75.5280, name: { en: 'Lambra Bazaar', hi: 'लांबड़ा बाज़ार' } },
        { id: 'jn5', km: 18.5, x: 562, y: 158, lat: 31.2020, lng: 75.5050, name: { en: 'Kang Sabu', hi: 'कंग साबू' } },
        { id: 'jn6', km: 25.0, x: 678, y: 255, lat: 31.1270, lng: 75.4818, name: { en: 'Nakodar Bus Stand', hi: 'नकोदर बस स्टैंड' } }
      ]
    }
  ];

  /* =========================================================================
     2. BILINGUAL DICTIONARY (EN / HI)
     ========================================================================= */
  const I18N = {
    en: {
      preloaderMeta: 'INITIALIZING TELEMETRY · PUNJAB CORRIDORS',
      navHome: 'Home',
      navProblem: 'The Problem',
      navExperience: 'Experience',
      navRoutes: 'Routes',
      navTech: 'Technology',
      navAbout: 'About',
      navLaunch: 'LAUNCH APP',
      heroKicker: 'SMALL-TOWN INDIA · ZERO-HARDWARE TRANSIT PROTOTYPE',
      heroMainHeadline: 'THE CITY NEVER STOPS. NEITHER SHOULD YOUR JOURNEY.',
      heroAltHeadline: 'KNOW WHERE YOUR BUS IS. KNOW WHEN TO MOVE.',
      heroDesc: 'A smarter way to track buses, understand arrival times and make everyday commuting more predictable across India\'s growing towns and cities.',
      heroExplore: 'EXPLORE BUS TRACK',
      heroLaunch: 'LAUNCH INTERACTIVE APP',
      heroStatSpeed: 'SIM SPEED',
      heroStatCorridors: 'CORRIDORS',
      heroStatMode: 'ARCHITECTURE',
      scrollCue: 'SCROLL TO EXPLORE',
      heroHonestTag: 'Simulated Demo Telemetry · No Connected Fleet Backend',
      probEyebrow: '01 / THE PROBLEM WE SOLVE',
      probHeadline: 'EVERY MINUTE MATTERS.',
      probLead: 'Across smaller Indian towns, daily commuters wait on highway edges without knowing whether their bus passed five minutes ago or is stuck thirty minutes behind.',
      story1Title: 'Standing at an Unmarked Stop',
      story1Desc: 'Students and workers leave home early out of guesswork, waiting along busy state highways with no arrival board.',
      story2Title: 'Zero Visibility Into Delays',
      story2Desc: 'When railway crossings or highway congestion slow a bus down, commuters at downstream stops have no way to know.',
      story3Title: 'Walking Out Too Early—Or Too Late',
      story3Desc: 'Without knowing the gap between walking time and bus arrival, everyday travel becomes unpredictable.',
      story4Title: 'Clarity Without Hardware Boxes',
      story4Desc: 'BusTrack turns a conductor\'s smartphone into a live route beacon, giving passengers clear ETAs and leave-home timing.',
      routeEyebrow: '02 / LIVE ROUTE CONTROL SYSTEM',
      routeHeadline: 'REAL CORRIDORS. REAL STOPS.',
      routeLead: 'Explore the three Punjab corridors powered by the same stop coordinates, distances, and ETA math used in the BusTrack application.',
      simHonestBadge: 'Simulated Demonstration Telemetry · No Live Fleet Backend',
      trafficToggleLabel: 'Traffic Simulation',
      openInApp: 'OPEN IN APP',
      mapClickHint: 'Click any stop pin to inspect ETA',
      hudNextStop: 'NEXT STOP',
      hudSpeed: 'SPEED',
      hudProgress: 'PROGRESS',
      hudRemaining: 'REMAINING',
      stopTimelineTitle: 'Stop-Wise ETAs',
      paxEyebrow: '03 / PASSENGER EXPERIENCE',
      paxHeadline: 'LESS WAITING. MORE KNOWING.',
      paxLead: 'Select your boarding stop and walking duration. BusTrack computes the exact gap between bus ETA and your walk so you step out right on time.',
      paxPoint1: 'Click stops directly on the route map or dropdown',
      paxPoint2: 'Real-time recalculation when traffic slows the corridor',
      paxPoint3: 'Guest access in app.html with zero sign-up friction',
      plannerTitle: 'LIVE LEAVE-HOME PLANNER',
      boardingStopLabel: 'Boarding Stop',
      walkTimeLabel: 'Walk Time',
      simulateTrafficBtn: 'Simulate Heavy Corridor Traffic',
      condConsoleTag: 'CONDUCTOR MOBILITY CONSOLE',
      condNextStopLabel: 'APPROACHING STOP',
      voiceDemoBtn: 'ANNOUNCE STOP',
      occupancyLabel: 'SEAT OCCUPANCY',
      condEyebrow: '04 / CONDUCTOR EXPERIENCE',
      condHeadline: 'ONE TAP. THE JOURNEY BEGINS.',
      condLead: 'Designed for conductors on the move: one tap starts trip telemetry using device GPS with simulated fallback, large touch counters track occupancy, and built-in speech announces upcoming stops.',
      tryConductorApp: 'TRY CONDUCTOR CONSOLE IN APP',
      techEyebrow: '05 / ZERO-HARDWARE ARCHITECTURE',
      techHeadline: 'SMARTER MOBILITY. WITHOUT EXTRA HARDWARE.',
      techLead: 'BusTrack demonstrates how everyday browser APIs can replace expensive proprietary vehicle trackers. Device GPS is read locally when permitted, with honest simulated telemetry when stationary or offline.',
      archHonestNote: 'Honest Prototype Scope: BusTrack runs locally in your browser with no production backend or live fleet network. When device GPS is stationary or denied, simulated telemetry powers demonstrations.',
      biEyebrow: '06 / BILINGUAL ACCESSIBILITY',
      biHeadline: 'BUILT FOR INDIA. BUILT FOR EVERYONE.',
      biLead: 'Every route name, stop label, ETA countdown, login form, and Web Speech announcement works seamlessly in both English and Hindi.',
      featEyebrow: '07 / SYSTEM CAPABILITIES',
      featHeadline: 'ENGINEERED FOR REAL COMMUTES.',
      f1Title: 'Live Stop-by-Stop Countdowns',
      f1Desc: 'Remaining corridor kilometers divided dynamically by active bus speed give transparent minute-by-minute arrival estimates.',
      f2Title: 'Walk-Time Synchronization',
      f2Desc: 'Pairs your walking minutes with stop ETA so you avoid standing idle at the roadside.',
      f3Title: 'Honest Signal Handling',
      f3Desc: 'Uses browser Geolocation API when available and clearly labels simulated fallback during demos.',
      f4Title: 'Congestion Stress Test',
      f4Desc: 'Simulate highway slowdowns in one click and watch speed drop and every stop ETA recalculate honestly.',
      f5Title: 'Bilingual Audio Callouts',
      f5Desc: 'Hands-free next-stop announcements powered by the browser\'s Web Speech API.',
      f6Title: 'Zero External Libraries Inside app.html',
      f6Desc: 'The complete interactive BusTrack app lives inside a single standalone HTML file with system fonts, inline SVG maps, and localStorage persistence—working even offline.',
      openStandalone: 'OPEN STANDALONE APP.HTML',
      bigRouteEyebrow: '08 / PUNJAB TRANSIT CORRIDORS',
      bigRouteHeadline: 'THREE ROUTES. ONE SMARTER WAY TO TRAVEL.',
      ctaHeadline: 'YOUR NEXT JOURNEY STARTS HERE.',
      ctaLead: 'Explore a smarter way to experience everyday bus travel.',
      ctaLaunch: 'LAUNCH BUS TRACK',
      ctaGithub: 'EXPLORE THE PROJECT ON GITHUB',
      footerDesc: 'Zero-hardware, bilingual bus tracking prototype built for small-town India corridors.',
      modeSvgBtn: 'SVG Telemetry',
      modeGmapBtn: 'Google Maps',
      gmapPin: 'Live Pin',
      gmapRoute: 'Full Route',
      detectGpsLanding: '📍 USE MY LOCATION (GPS)'
    },
    hi: {
      preloaderMeta: 'टेलीमेट्री शुरू हो रही है · पंजाब रूट्स',
      navHome: 'होम',
      navProblem: 'समस्या',
      navExperience: 'अनुभव',
      navRoutes: 'रूट्स',
      navTech: 'तकनीक',
      navAbout: 'परिचय',
      navLaunch: 'ऐप खोलें',
      heroKicker: 'छोटे शहरों के लिए · बिना अतिरिक्त हार्डवेयर ट्रैकिंग',
      heroMainHeadline: 'शहर कभी नहीं रुकता। आपका सफ़र भी नहीं रुकना चाहिए।',
      heroAltHeadline: 'जानिए आपकी बस कहाँ है। जानिए कब निकलना है।',
      heroDesc: 'भारत के छोटे शहरों और कस्बों में बस की लोकेशन, सटीक ETA और रोज़ाना के सफ़र को आसान बनाने का स्मार्ट तरीका।',
      heroExplore: 'बस ट्रैक देखें',
      heroLaunch: 'इंटरैक्टिव ऐप खोलें',
      heroStatSpeed: 'सिम गति',
      heroStatCorridors: 'कॉरिडोर',
      heroStatMode: 'आर्किटेक्चर',
      scrollCue: 'आगे देखने के लिए स्क्रॉल करें',
      heroHonestTag: 'सिम्युलेटेड डेमो टेलीमेट्री · कोई लाइव फ़्लीट सर्वर नहीं',
      probEyebrow: '01 / हम क्या हल कर रहे हैं',
      probHeadline: 'हर मिनट मायने रखता है।',
      probLead: 'छोटे भारतीय शहरों में यात्रियों को हाईवे स्टॉप पर बिना किसी जानकारी के इंतज़ार करना पड़ता है कि बस निकल गई या ट्रैफिक में फंसी है।',
      story1Title: 'बिना सूचना वाले स्टॉप पर इंतज़ार',
      story1Desc: 'छात्र और कामकाजी यात्री अंदाज़े से घर से जल्दी निकलते हैं और हाईवे किनारे खड़े रहते हैं।',
      story2Title: 'देरी की कोई जानकारी नहीं',
      story2Desc: 'रेलवे क्रॉसिंग या जाम की वजह से बस धीमी होने पर अगले स्टॉप के यात्रियों को कुछ पता नहीं चलता।',
      story3Title: 'बहुत जल्दी या बहुत देर से निकलना',
      story3Desc: 'पैदल समय और बस के आने के बीच सही तालमेल न होने से हर सफ़र अनिश्चित बन जाता है।',
      story4Title: 'बिना महंगे हार्डवेयर के स्पष्टता',
      story4Desc: 'BusTrack कंडक्टर के सामान्य स्मार्टफोन को लाइव रूट बीकन में बदल देता है।',
      routeEyebrow: '02 / लाइव रूट कंट्रोल सिस्टम',
      routeHeadline: 'असली कॉरिडोर। असली स्टॉप।',
      routeLead: 'पंजाब के तीनों बस कॉरिडोर देखें—उन्हीं स्टॉप नामों, दूरियों और ETA गणित के साथ जो मुख्य ऐप में हैं।',
      simHonestBadge: 'सिम्युलेटेड डेमो टेलीमेट्री · लोकल प्रोटोटाइप',
      trafficToggleLabel: 'ट्रैफिक सिमुलेशन',
      openInApp: 'ऐप में खोलें',
      mapClickHint: 'ETA देखने के लिए किसी भी स्टॉप पर क्लिक करें',
      hudNextStop: 'अगला स्टॉप',
      hudSpeed: 'गति',
      hudProgress: 'प्रगति',
      hudRemaining: 'शेष दूरी',
      stopTimelineTitle: 'स्टॉप-वार ETA',
      paxEyebrow: '03 / यात्री अनुभव',
      paxHeadline: 'कम इंतज़ार। पूरी जानकारी।',
      paxLead: 'अपना बोर्डिंग स्टॉप और पैदल चलने का समय चुनें। BusTrack ठीक समय बताता है कि घर से कब निकलना है।',
      paxPoint1: 'रूट मैप या ड्रॉपडाउन से सीधे स्टॉप चुनें',
      paxPoint2: 'ट्रैफिक बढ़ने पर ETA अपने आप अपडेट होता है',
      paxPoint3: 'app.html में बिना साइन-अप के तुरंत गेस्ट एक्सेस',
      plannerTitle: 'स्मार्ट घर-से-निकलने की सलाह',
      boardingStopLabel: 'बोर्डिंग स्टॉप',
      walkTimeLabel: 'पैदल समय',
      simulateTrafficBtn: 'भारी ट्रैफिक सिमुलेट करें',
      condConsoleTag: 'कंडक्टर मोबिलिटी कंसोल',
      condNextStopLabel: 'आने वाला स्टॉप',
      voiceDemoBtn: 'स्टॉप की घोषणा करें',
      occupancyLabel: 'सीट क्षमता',
      condEyebrow: '04 / कंडक्टर अनुभव',
      condHeadline: 'एक टैप। सफ़र शुरू।',
      condLead: 'चलती बस में कंडक्टरों के लिए आसान: एक टैप से GPS या सिम्युलेटेड ट्रिप शुरू करें, सीट गिनें और आवाज़ से अगला स्टॉप बोलें।',
      tryConductorApp: 'ऐप में कंडक्टर कंसोल चलाएँ',
      techEyebrow: '05 / ज़ीरो-हार्डवेयर आर्किटेक्चर',
      techHeadline: 'स्मार्ट मोबिलिटी। बिना किसी अतिरिक्त हार्डवेयर के।',
      techLead: 'BusTrack दिखाता है कि ब्राउज़र API महंगे GPS बॉक्स की जगह कैसे ले सकते हैं—अनुमति मिलने पर लाइव GPS और डेमो में सिम्युलेटेड फ़ीड।',
      archHonestNote: 'ईमानदार प्रोटोटाइप सूचना: BusTrack बिना बैकएंड के ब्राउज़र में लोकल चलता है। जब डिवाइस GPS स्थिर या बंद हो, तब सिम्युलेटेड टेलीमेट्री चलती है।',
      biEyebrow: '06 / द्विभाषी अनुभव',
      biHeadline: 'भारत के लिए। हर यात्री के लिए।',
      biLead: 'रूट के नाम, स्टॉप, ETA काउंटडाउन, लॉगिन और वॉइस घोषणा—सब कुछ अंग्रेज़ी और हिंदी दोनों में काम करता है।',
      featEyebrow: '07 / सिस्टम क्षमताएँ',
      featHeadline: 'असली सफ़र के लिए बनाया गया।',
      f1Title: 'लाइव स्टॉप-दर-स्टॉप काउंटडाउन',
      f1Desc: 'शेष किलोमीटर और सक्रिय गति के आधार पर हर स्टॉप का ईमानदार ETA।',
      f2Title: 'पैदल समय से तालमेल',
      f2Desc: 'स्टॉप तक चलने के समय को बस के ETA से जोड़कर सही समय बताता है।',
      f3Title: 'ईमानदार सिग्नल हैंडलिंग',
      f3Desc: 'उपलब्ध होने पर डिवाइस GPS और डेमो में स्पष्ट सिम्युलेटेड बैकअप।',
      f4Title: 'ट्रैफिक तनाव परीक्षण',
      f4Desc: 'एक क्लिक में जाम सिमुलेट करें और हर स्टॉप के ETA में बदलाव देखें।',
      f5Title: 'द्विभाषी वॉइस अलर्ट',
      f5Desc: 'Web Speech API द्वारा हिंदी और अंग्रेज़ी में अगला स्टॉप बोलने की सुविधा।',
      f6Title: 'app.html में बिना बाहरी लाइब्रेरी',
      f6Desc: 'पूरा ऑफ़लाइन-तैयार ऐप एक ही HTML फ़ाइल में चलता है।',
      openStandalone: 'स्टैंडअलोन APP.HTML खोलें',
      bigRouteEyebrow: '08 / पंजाब ट्रांज़िट कॉरिडोर',
      bigRouteHeadline: 'तीन रूट। सफ़र का एक स्मार्ट तरीका।',
      ctaHeadline: 'आपका अगला सफ़र यहाँ से शुरू होता है।',
      ctaLead: 'रोज़ाना की बस यात्रा का ज़्यादा स्मार्ट अनुभव देखें।',
      ctaLaunch: 'BUS TRACK लॉन्च करें',
      ctaGithub: 'GITHUB पर प्रोजेक्ट देखें',
      footerDesc: 'छोटे शहरों के लिए बिना अतिरिक्त हार्डवेयर का द्विभाषी बस ट्रैकिंग प्रोटोटाइप।',
      modeSvgBtn: 'SVG मैप',
      modeGmapBtn: 'Google Maps',
      gmapPin: 'लाइव पिन',
      gmapRoute: 'पूरा रूट',
      detectGpsLanding: '📍 मेरी लोकेशन लें (GPS)'
    }
  };

  /* =========================================================================
     3. SHARED STATE
     ========================================================================= */
  const state = {
    lang: 'en',
    routeId: 'jal-phg',
    progressKm: 3.4,
    selectedStopIdx: 3,
    walkMinutes: 6,
    heavyTraffic: false,
    demoRunning: true,
    paxCount: 22,
    storyIdx: 0,
    cmdMapMode: 'svg', // 'svg' | 'gmap'
    cmdGmapFocus: 'pin', // 'pin' | 'route'
    lastCmdGmapUrl: ''
  };

  const $ = (id) => document.getElementById(id);

  function getRoute() {
    return ROUTES.find(r => r.id === state.routeId) || ROUTES[0];
  }

  function getSpeedKmh(route) {
    if (!state.demoRunning) return 0;
    const base = state.heavyTraffic ? Math.round(route.baseSpeedKmh * 0.46) : route.baseSpeedKmh;
    return Math.max(12, base);
  }

  function getNextStopIdx(route) {
    for (let i = 0; i < route.stops.length; i++) {
      if (route.stops[i].km > state.progressKm + 0.05) return i;
    }
    return route.stops.length - 1;
  }

  function getEtaMin(route, stopKm) {
    const diff = stopKm - state.progressKm;
    if (diff <= 0.05) return 0;
    const spd = Math.max(12, state.heavyTraffic ? Math.round(route.baseSpeedKmh * 0.46) : route.baseSpeedKmh);
    return (diff / spd) * 60;
  }

  function haversineKm(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) ** 2 +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function getBusLatLng(route) {
    const stops = route.stops;
    for (let i = 0; i < stops.length - 1; i++) {
      const a = stops[i];
      const b = stops[i + 1];
      if (state.progressKm <= b.km) {
        const seg = Math.max(0.01, b.km - a.km);
        const tSeg = Math.max(0, Math.min(1, (state.progressKm - a.km) / seg));
        return { lat: a.lat + (b.lat - a.lat) * tSeg, lng: a.lng + (b.lng - a.lng) * tSeg };
      }
    }
    const last = stops[stops.length - 1];
    return { lat: last.lat, lng: last.lng };
  }

  function syncCmdGoogleMaps(force = false) {
    const route = getRoute();
    const isGmap = state.cmdMapMode === 'gmap';
    $('cmdModeSvg').classList.toggle('active', !isGmap);
    $('cmdModeGmap').classList.toggle('active', isGmap);
    $('cmdRouteSvg').classList.toggle('hidden', isGmap);
    $('cmdGmapPanel').classList.toggle('hidden', !isGmap);

    const busPos = getBusLatLng(route);
    $('cmdGpsCoords').textContent = `${busPos.lat.toFixed(4)}° N, ${busPos.lng.toFixed(4)}° E`;

    const origin = `${route.stops[0].lat},${route.stops[0].lng}`;
    const dest = `${route.stops[route.stops.length - 1].lat},${route.stops[route.stops.length - 1].lng}`;
    const waypoints = route.stops.slice(1, -1).map(s => `${s.lat},${s.lng}`).join('|');
    $('cmdGmapExt').href = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(dest)}&waypoints=${encodeURIComponent(waypoints)}&travelmode=driving`;

    if (isGmap && navigator.onLine !== false) {
      const url = state.cmdGmapFocus === 'route'
        ? `https://maps.google.com/maps?saddr=${origin}&daddr=${dest}&output=embed`
        : `https://maps.google.com/maps?q=${busPos.lat.toFixed(4)},${busPos.lng.toFixed(4)}&z=13&output=embed`;
      if (force || url !== state.lastCmdGmapUrl) {
        state.lastCmdGmapUrl = url;
        $('cmdGmapIframe').src = url;
      }
    }
  }

  /* =========================================================================
     4. LANGUAGE APPLICATION
     ========================================================================= */
  function applyLanguage(lang) {
    state.lang = lang;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-set-lang]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-set-lang') === lang);
    });

    const dict = I18N[lang] || I18N.en;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });

    renderStoryVisual(state.storyIdx);
    renderCorridorButtons();
    renderCmdRouteSvg();
    renderPaxStopSelect();
    renderCorridorCards();
    updateLiveTelemetry();
  }

  /* =========================================================================
     5. PROBLEM STORYTELLING SVG VISUALS
     ========================================================================= */
  function renderStoryVisual(idx) {
    state.storyIdx = idx;
    document.querySelectorAll('.problem-step').forEach((btn, i) => {
      btn.classList.toggle('active', i === idx);
    });

    const captions = {
      en: [
        'Without live route telemetry, commuters guess when to walk to the highway stop.',
        'Highway bottlenecks or railway crossings ripple invisibly down the entire corridor.',
        'Missing a bus by 2 minutes means waiting another 25–40 minutes on the roadside.',
        'BusTrack shares live route progress and stop-wise ETAs—no hardware box required.'
      ],
      hi: [
        'बिना लाइव टेलीमेट्री के यात्री अंदाज़े से बस स्टॉप पर पहुँचते हैं।',
        'हाईवे जाम या फाटक बंद होने की खबर आगे के स्टॉप तक नहीं पहुँचती।',
        'बस 2 मिनट पहले निकल जाने पर 25–40 मिनट का अतिरिक्त इंतज़ार करना पड़ता है।',
        'BusTrack बिना किसी हार्डवेयर बॉक्स के लाइव रूट और सही ETA दिखाता है।'
      ]
    };

    const labels = [
      'CHAPTER 01 / THE WAIT',
      'CHAPTER 02 / UNCERTAINTY',
      'CHAPTER 03 / BLIND TIMING',
      'CHAPTER 04 / BUSTRACK VISIBILITY'
    ];

    $('storyStageLabel').textContent = labels[idx];
    $('storyStageCaption').textContent = captions[state.lang][idx];
    $('storyStagePill').textContent = idx === 3
      ? (state.lang === 'hi' ? 'BusTrack समाधान' : 'BusTrack Solution')
      : (state.lang === 'hi' ? 'यात्री की चुनौती' : 'Commuter Reality');

    const svg = $('storySvg');
    if (idx === 0) {
      svg.innerHTML = `
        <line x1="20" y1="215" x2="520" y2="215" stroke="rgba(255,255,255,0.16)" stroke-width="2" />
        <rect x="120" y="95" width="120" height="120" rx="8" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="2" />
        <line x1="110" y1="95" x2="250" y2="95" stroke="#9ca3af" stroke-width="4" stroke-linecap="round" />
        <circle cx="180" cy="145" r="10" fill="#9ca3af" />
        <path d="M 164 215 L 168 164 L 192 164 L 196 215" fill="#4b5563" />
        <circle cx="385" cy="120" r="36" fill="rgba(245,158,11,0.08)" stroke="#f59e0b" stroke-width="2" stroke-dasharray="6 4" />
        <text x="385" y="128" text-anchor="middle" fill="#fde68a" font-size="26" font-family="monospace" font-weight="700">?</text>
        <text x="385" y="176" text-anchor="middle" fill="#9ca3af" font-size="11" font-family="monospace">NO LIVE ETA</text>
      `;
    } else if (idx === 1) {
      svg.innerHTML = `
        <path d="M 40 160 C 160 160, 210 95, 310 135 C 390 165, 440 115, 500 115" fill="none" stroke="rgba(244,63,94,0.35)" stroke-width="6" stroke-dasharray="10 8" />
        <circle cx="245" cy="118" r="22" fill="rgba(244,63,94,0.18)" stroke="#f43f5e" stroke-width="2" />
        <text x="245" y="123" text-anchor="middle" fill="#fecdd3" font-size="12" font-family="monospace" font-weight="700">JAM</text>
        <circle cx="465" cy="115" r="10" fill="#6b7280" />
        <text x="465" y="148" text-anchor="middle" fill="#9ca3af" font-size="10" font-family="monospace">STOP WAITING</text>
      `;
    } else if (idx === 2) {
      svg.innerHTML = `
        <rect x="60" y="70" width="175" height="92" rx="14" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.14)" />
        <text x="80" y="102" fill="#9ca3af" font-size="11" font-family="monospace">WALK TO STOP</text>
        <text x="80" y="134" fill="#f3f4ef" font-size="22" font-family="monospace" font-weight="700">08 MIN</text>
        <rect x="305" y="70" width="175" height="92" rx="14" fill="rgba(245,158,11,0.08)" stroke="rgba(245,158,11,0.35)" />
        <text x="325" y="102" fill="#fde68a" font-size="11" font-family="monospace">BUS ARRIVAL</text>
        <text x="325" y="134" fill="#fde68a" font-size="22" font-family="monospace" font-weight="700">UNKNOWN</text>
        <line x1="245" y1="116" x2="295" y2="116" stroke="#f43f5e" stroke-width="2.5" stroke-dasharray="4 4" />
      `;
    } else {
      svg.innerHTML = `
        <path d="M 45 170 C 165 170, 215 80, 325 110 C 410 132, 445 75, 498 75" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="6" stroke-dasharray="8 6" />
        <path d="M 45 170 C 165 170, 215 80, 325 110" fill="none" stroke="#b9ff3c" stroke-width="6" stroke-linecap="round" />
        <circle cx="325" cy="110" r="11" fill="#b9ff3c" />
        <circle cx="498" cy="75" r="8" fill="#22d3ee" />
        <rect x="260" y="155" width="235" height="62" rx="12" fill="rgba(16,185,129,0.16)" stroke="#10b981" />
        <text x="278" y="180" fill="#a7f3d0" font-size="10.5" font-family="monospace">LEAVE HOME IN 6 MIN</text>
        <text x="278" y="202" fill="#f3f4ef" font-size="13" font-weight="700">Bus ETA 12m · Walk 6m</text>
      `;
    }
  }

  /* =========================================================================
     6. COMMAND ROUTE MAP RENDERING & SIMULATION LOOP
     ========================================================================= */
  function buildPath(stops) {
    let d = `M ${stops[0].x} ${stops[0].y}`;
    for (let i = 0; i < stops.length - 1; i++) {
      const p0 = stops[i];
      const p1 = stops[i + 1];
      const cx = (p0.x + p1.x) / 2;
      d += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
    }
    return d;
  }

  function renderCorridorButtons() {
    const container = $('corridorSelector');
    container.innerHTML = ROUTES.map((r, idx) => `
      <button type="button" class="corridor-btn ${r.id === state.routeId ? 'active' : ''}" data-corridor="${r.id}">
        <span class="corridor-btn-title">0${idx + 1} · ${r.name[state.lang]}</span>
        <span class="corridor-btn-sub">${r.totalKm} km · ${r.code}</span>
      </button>
    `).join('');

    container.querySelectorAll('.corridor-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        selectRoute(btn.getAttribute('data-corridor'));
      });
    });
  }

  function selectRoute(routeId) {
    state.routeId = routeId;
    state.progressKm = 2.4;
    state.selectedStopIdx = 3;
    renderCorridorButtons();
    renderCmdRouteSvg();
    renderPaxStopSelect();
    updateLiveTelemetry();
    syncCmdGoogleMaps(true);
  }

  function renderCmdRouteSvg() {
    const route = getRoute();
    const svg = $('cmdRouteSvg');
    const pathD = buildPath(route.stops);

    const stopNodes = route.stops.map((s, idx) => {
      const dy = idx % 2 === 0 ? -24 : 30;
      return `
        <g class="cmd-stop-pin" data-idx="${idx}" style="cursor:pointer;">
          <circle cx="${s.x}" cy="${s.y}" r="22" fill="transparent" />
          <circle id="cmdPinRing-${idx}" cx="${s.x}" cy="${s.y}" r="11" fill="#0c1016" stroke="#6b7280" stroke-width="2.5" />
          <circle id="cmdPinDot-${idx}" cx="${s.x}" cy="${s.y}" r="4.5" fill="#f3f4ef" />
          <g transform="translate(${s.x}, ${s.y + dy})">
            <rect x="-64" y="-12" width="128" height="22" rx="7" fill="rgba(5,7,9,0.88)" stroke="rgba(255,255,255,0.14)" />
            <text x="0" y="3" text-anchor="middle" fill="#f3f4ef" font-size="10.5" font-weight="650">${s.name[state.lang]}</text>
          </g>
          <text x="${s.x}" y="${s.y + (dy > 0 ? 48 : -32)}" text-anchor="middle" fill="#9ca3af" font-size="9.5" font-family="monospace">${s.km.toFixed(1)} km</text>
        </g>
      `;
    }).join('');

    svg.innerHTML = `
      <defs>
        <linearGradient id="cmdDoneGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#10b981" />
          <stop offset="100%" stop-color="#b9ff3c" />
        </linearGradient>
      </defs>
      <path id="cmdPathBase" d="${pathD}" fill="none" stroke="rgba(156,163,175,0.24)" stroke-width="6" stroke-dasharray="10 8" stroke-linecap="round" />
      <path id="cmdPathDone" d="${pathD}" fill="none" stroke="url(#cmdDoneGrad)" stroke-width="6" stroke-linecap="round" />
      ${stopNodes}
      <g id="cmdBusMarker">
        <circle cx="0" cy="0" r="18" fill="rgba(185,255,60,0.22)" />
        <circle cx="0" cy="0" r="11" fill="#b9ff3c" stroke="#050709" stroke-width="2.5" />
        <path d="M -4 -3 L 5 0 L -4 3 Z" fill="#050709" />
      </g>
    `;

    svg.querySelectorAll('.cmd-stop-pin').forEach(pin => {
      pin.addEventListener('click', () => {
        state.selectedStopIdx = Number(pin.getAttribute('data-idx'));
        $('paxStopSelect').value = String(state.selectedStopIdx);
        updateLiveTelemetry();
      });
    });
  }

  function renderPaxStopSelect() {
    const route = getRoute();
    const sel = $('paxStopSelect');
    if (state.selectedStopIdx >= route.stops.length) state.selectedStopIdx = route.stops.length - 1;
    sel.innerHTML = route.stops.map((s, idx) =>
      `<option value="${idx}" ${idx === state.selectedStopIdx ? 'selected' : ''}>${s.name[state.lang]} (${s.km} km)</option>`
    ).join('');
    $('paxRouteNameTag').textContent = route.name[state.lang];
  }

  function updateLiveTelemetry() {
    const route = getRoute();
    const speed = getSpeedKmh(route);
    const nextIdx = getNextStopIdx(route);
    const nextStop = route.stops[nextIdx];
    const pct = Math.min(100, Math.round((state.progressKm / route.totalKm) * 100));
    const remKm = Math.max(0, route.totalKm - state.progressKm);

    // Hero HUD
    $('heroBusTag').textContent = `${route.code} · DEMO UNIT`;
    $('heroCorridorTag').textContent = route.name[state.lang].toUpperCase();
    $('heroLiveSpeed').textContent = `${speed} km/h`;
    const nextEtaHero = Math.max(1, Math.round(getEtaMin(route, nextStop.km)));
    $('heroSvgEta').textContent = `ETA ~${nextEtaHero} MIN · ${remKm.toFixed(1)} KM`;
    $('mosaicEtaNum').textContent = `${String(nextEtaHero).padStart(2, '0')} MIN`;

    // Command Map SVG
    const base = $('cmdPathBase');
    const done = $('cmdPathDone');
    const bus = $('cmdBusMarker');
    if (base && done && bus) {
      const len = base.getTotalLength();
      const ratio = Math.max(0, Math.min(1, state.progressKm / route.totalKm));
      const cur = len * ratio;
      const pt = base.getPointAtLength(cur);
      const pt2 = base.getPointAtLength(Math.min(len, cur + 3));
      const angle = Math.atan2(pt2.y - pt.y, pt2.x - pt.x) * (180 / Math.PI);

      done.style.strokeDasharray = `${len}`;
      done.style.strokeDashoffset = `${Math.max(0, len - cur)}`;
      bus.setAttribute('transform', `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)}) rotate(${angle.toFixed(1)})`);

      route.stops.forEach((s, i) => {
        const ring = $(`cmdPinRing-${i}`);
        const dot = $(`cmdPinDot-${i}`);
        if (!ring || !dot) return;
        const passed = state.progressKm >= s.km - 0.05;
        if (i === state.selectedStopIdx) {
          ring.setAttribute('stroke', '#22d3ee');
          dot.setAttribute('fill', '#22d3ee');
        } else if (passed) {
          ring.setAttribute('stroke', '#10b981');
          dot.setAttribute('fill', '#10b981');
        } else {
          ring.setAttribute('stroke', '#6b7280');
          dot.setAttribute('fill', '#f3f4ef');
        }
      });
    }

    // Command HUD
    $('cmdBusCode').textContent = `UNIT: ${route.code}`;
    $('cmdNextStop').textContent = nextStop.name[state.lang];
    $('cmdSpeed').textContent = `${speed} km/h`;
    $('cmdProgress').textContent = `${pct}%`;
    $('cmdRemaining').textContent = `${remKm.toFixed(1)} km`;
    syncCmdGoogleMaps(false);

    // Traffic Buttons Sync
    $('cmdTrafficBtn').classList.toggle('active', state.heavyTraffic);
    $('cmdTrafficState').textContent = state.heavyTraffic ? (state.lang === 'hi' ? 'भारी' : 'HEAVY') : (state.lang === 'hi' ? 'सामान्य' : 'NORMAL');
    $('cmdTrafficState').style.color = state.heavyTraffic ? '#fda4af' : 'var(--emerald)';
    $('paxTrafficToggle').classList.toggle('active', state.heavyTraffic);
    $('paxTrafficBadge').textContent = state.heavyTraffic ? 'ON' : 'OFF';

    // Stops List
    const passedTxt = state.lang === 'hi' ? 'निकल चुकी' : 'Passed';
    const minTxt = state.lang === 'hi' ? 'मिनट' : 'min';
    $('cmdStopsList').innerHTML = route.stops.map((s, idx) => {
      const passed = state.progressKm >= s.km - 0.05;
      const isNext = !passed && idx === nextIdx;
      const isSel = idx === state.selectedStopIdx;
      const eta = Math.max(1, Math.round(getEtaMin(route, s.km)));
      return `
        <div class="stop-row ${passed ? 'passed' : ''} ${isNext ? 'next' : ''} ${isSel ? 'selected' : ''}" data-row-stop="${idx}">
          <div>
            <div style="font-size:0.9rem;font-weight:650;">${idx + 1}. ${s.name[state.lang]}</div>
            <div class="mono" style="font-size:0.72rem;color:var(--text-muted);">${s.km.toFixed(1)} km</div>
          </div>
          <div class="mono" style="font-size:0.84rem;font-weight:700;color:${passed ? 'var(--text-dim)' : 'var(--lime)'};">
            ${passed ? passedTxt : `~${eta} ${minTxt}`}
          </div>
        </div>
      `;
    }).join('');

    $('cmdStopsList').querySelectorAll('[data-row-stop]').forEach(row => {
      row.addEventListener('click', () => {
        state.selectedStopIdx = Number(row.getAttribute('data-row-stop'));
        $('paxStopSelect').value = String(state.selectedStopIdx);
        updateLiveTelemetry();
      });
    });

    // Passenger Leave-Home Planner
    const selStop = route.stops[state.selectedStopIdx] || route.stops[route.stops.length - 1];
    $('paxSelectedStopBadge').textContent = `${state.lang === 'hi' ? 'स्टॉप' : 'BOARDING'}: ${selStop.name[state.lang].toUpperCase()}`;
    const callout = $('paxLeaveCallout');
    callout.classList.remove('urgent', 'passed');

    if (state.progressKm >= selStop.km - 0.05) {
      callout.classList.add('passed');
      $('paxLeaveBig').textContent = state.lang === 'hi' ? 'बस यह स्टॉप पार कर चुकी है' : 'Bus already passed this stop';
      $('paxLeaveDetail').textContent = state.lang === 'hi' ? 'आगे का स्टॉप चुनें या मैप रीसेट करें।' : 'Select a later stop or click Reset on the map.';
    } else {
      const eta = Math.max(1, Math.round(getEtaMin(route, selStop.km)));
      const leaveIn = eta - state.walkMinutes;
      if (leaveIn <= 2) {
        callout.classList.add('urgent');
        $('paxLeaveBig').textContent = state.lang === 'hi'
          ? `अभी निकलें! बस ${eta} मिनट दूर है`
          : `Leave NOW! Bus is ${eta} min away`;
      } else {
        $('paxLeaveBig').textContent = state.lang === 'hi'
          ? `${leaveIn} मिनट में घर से निकलें`
          : `Leave home in ${leaveIn} min`;
      }
      $('paxLeaveDetail').textContent = state.lang === 'hi'
        ? `बस ETA: ${eta} मिनट · पैदल समय: ${state.walkMinutes} मिनट`
        : `Bus ETA: ${eta} min · Walk time: ${state.walkMinutes} min`;
    }

    // Conductor Console Sync
    $('condGaugeNum').textContent = String(speed);
    const arcOffset = Math.max(0, 138 - Math.round((speed / 60) * 138));
    $('speedArc').setAttribute('stroke-dashoffset', String(arcOffset));
    $('condNextStopName').textContent = nextStop.name[state.lang];
    $('condTripBtn').textContent = state.demoRunning
      ? (state.lang === 'hi' ? 'ट्रिप रोकें' : 'PAUSE DEMO TRIP')
      : (state.lang === 'hi' ? 'ट्रिप शुरू करें' : 'START DEMO TRIP');
    $('condPaxReadout').textContent = state.lang === 'hi'
      ? `${state.paxCount} / 45 सीटें`
      : `${state.paxCount} / 45 Seats`;
  }

  /* =========================================================================
     7. HORIZONTAL CORRIDOR CARDS (Phase 12)
     ========================================================================= */
  function renderCorridorCards() {
    const track = $('corridorsTrack');
    track.innerHTML = ROUTES.map((r, i) => {
      const d = buildPath(r.stops.map(s => ({ x: s.x * 0.44, y: s.y * 0.56 })));
      const stopsHtml = r.stops.map((s, idx) =>
        `<div style="display:flex;justify-content:space-between;font-size:0.82rem;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.06);">
          <span>${idx + 1}. ${s.name[state.lang]}</span>
          <span class="mono" style="color:var(--text-muted);">${s.km.toFixed(1)} km</span>
        </div>`
      ).join('');

      return `
        <article class="corridor-story-card">
          <div>
            <div class="corridor-num">0${i + 1}</div>
            <h3 style="font-size:1.55rem;font-weight:800;margin:6px 0;">${r.name[state.lang]}</h3>
            <p style="font-size:0.9rem;color:var(--text-muted);margin-bottom:14px;">${r.tagline[state.lang]}</p>
            <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:14px;">
              <span class="honest-tag live-tag">${r.totalKm} KM</span>
              <span class="honest-tag">${r.code}</span>
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <button type="button" class="btn-launch" data-inspect-route="${r.id}">
                ${state.lang === 'hi' ? 'मैप पर देखें' : 'INSPECT ROUTE'}
              </button>
              <a href="app.html" class="btn-outline-xl" style="padding:9px 16px;font-size:0.78rem;">
                ${state.lang === 'hi' ? 'ऐप खोलें' : 'OPEN APP'}
              </a>
            </div>
          </div>
          <div>
            <svg viewBox="0 0 340 170" style="width:100%;height:auto;background:rgba(0,0,0,0.35);border-radius:14px;border:1px solid rgba(255,255,255,0.08);margin-bottom:12px;">
              <path d="${d}" fill="none" stroke="#10b981" stroke-width="3.5" stroke-linecap="round" />
              ${r.stops.map(s => `<circle cx="${(s.x * 0.44).toFixed(1)}" cy="${(s.y * 0.56).toFixed(1)}" r="4" fill="#b9ff3c" />`).join('')}
            </svg>
            ${stopsHtml}
          </div>
        </article>
      `;
    }).join('');

    track.querySelectorAll('[data-inspect-route]').forEach(btn => {
      btn.addEventListener('click', () => {
        selectRoute(btn.getAttribute('data-inspect-route'));
        $('routes').scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      });
    });
  }

  /* =========================================================================
     8. WEB SPEECH VOICE ANNOUNCEMENT
     ========================================================================= */
  function speakSample(langCode, customMsg = null) {
    const route = getRoute();
    const nextStop = route.stops[getNextStopIdx(route)];
    const eta = Math.max(1, Math.round(getEtaMin(route, nextStop.km)));
    const text = customMsg || (langCode === 'hi'
      ? `अगला स्टॉप: ${nextStop.name.hi}, लगभग ${eta} मिनट में पहुँचेंगे।`
      : `Next stop: ${nextStop.name.en}, arriving in ${eta} minutes.`);

    const bars = $('condWaveBars');
    if (bars) bars.classList.add('speaking');
    $('condVoiceFeedback').textContent = text;

    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = langCode === 'hi' ? 'hi-IN' : 'en-IN';
        utter.onend = () => bars && bars.classList.remove('speaking');
        utter.onerror = () => bars && bars.classList.remove('speaking');
        window.speechSynthesis.speak(utter);
        setTimeout(() => bars && bars.classList.remove('speaking'), 4000);
        return;
      } catch (e) {
        // fallback below
      }
    }
    setTimeout(() => bars && bars.classList.remove('speaking'), 1800);
  }

  /* =========================================================================
     9. HERO CANVAS PARTICLES & INTERACTIVE POLISH
     ========================================================================= */
  function initHeroCanvas() {
    const canvas = $('heroCanvas');
    if (!canvas || prefersReducedMotion) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0, h = 0;
    const mouse = { x: 0.5, y: 0.5 };
    const dots = Array.from({ length: 38 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00035,
      vy: (Math.random() - 0.5) * 0.00035,
      r: 1.2 + Math.random() * 1.8
    }));

    function resize() {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX / Math.max(1, window.innerWidth);
      mouse.y = e.clientY / Math.max(1, window.innerHeight);
    }, { passive: true });

    function draw() {
      ctx.clearRect(0, 0, w, h);
      dots.forEach((d, idx) => {
        d.x = (d.x + d.vx + 1) % 1;
        d.y = (d.y + d.vy + 1) % 1;
        const px = d.x * w + (mouse.x - 0.5) * 18;
        const py = d.y * h + (mouse.y - 0.5) * 18;
        ctx.fillStyle = idx % 3 === 0 ? 'rgba(185,255,60,0.42)' : 'rgba(16,185,129,0.32)';
        ctx.beginPath();
        ctx.arc(px, py, d.r, 0, Math.PI * 2);
        ctx.fill();
      });
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  /* =========================================================================
     10. MOTION SYSTEM (GSAP + Native Observer Fallback)
     ========================================================================= */
  function initMotion() {
    // Preloader dismissal
    const preloader = $('preloader');
    setTimeout(() => preloader && preloader.classList.add('done'), prefersReducedMotion ? 10 : 780);

    // Scroll Progress & Navbar Glass Transition
    const onScroll = () => {
      const y = window.scrollY;
      $('navWrap').classList.toggle('scrolled', y > 36);
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      $('scrollProgress').style.width = `${Math.min(100, (y / max) * 100)}%`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Pointer Aura + Hero 3D Card Tilt + Magnetic Buttons
    if (!prefersReducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const aura = $('cursorAura');
      window.addEventListener('mousemove', (e) => {
        aura.classList.add('active');
        aura.style.left = `${e.clientX}px`;
        aura.style.top = `${e.clientY}px`;
      }, { passive: true });

      const heroCard = $('heroBusCard');
      if (heroCard) {
        heroCard.addEventListener('mousemove', (e) => {
          const r = heroCard.getBoundingClientRect();
          const rx = ((e.clientY - r.top) / r.height - 0.5) * -7;
          const ry = ((e.clientX - r.left) / r.width - 0.5) * 7;
          heroCard.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
        });
        heroCard.addEventListener('mouseleave', () => {
          heroCard.style.transform = 'none';
        });
      }

      document.querySelectorAll('.magnetic').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
          const r = btn.getBoundingClientRect();
          const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
          const dy = (e.clientY - (r.top + r.height / 2)) * 0.16;
          btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
        });
        btn.addEventListener('mouseleave', () => {
          btn.style.transform = '';
        });
      });
    }

    // Active Nav Section Spy + Reveal Observer
    const revealEls = document.querySelectorAll('.reveal-up');
    if ('IntersectionObserver' in window && !prefersReducedMotion) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      revealEls.forEach(el => obs.observe(el));

      const sections = ['home', 'problem', 'routes', 'experience', 'technology', 'about'];
      const secObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            document.querySelectorAll('[data-nav]').forEach(link => {
              link.classList.toggle('active', link.getAttribute('data-nav') === id);
            });
          }
        });
      }, { threshold: 0.32 });
      sections.forEach(id => {
        const el = $(id);
        if (el) secObs.observe(el);
      });
    } else {
      revealEls.forEach(el => el.classList.add('in-view'));
    }

    // Optional GSAP Enhancement when CDN loads
    if (window.gsap && !prefersReducedMotion) {
      if (window.ScrollTrigger) window.gsap.registerPlugin(window.ScrollTrigger);
      window.gsap.from('#heroWordmark', { y: 32, opacity: 0, duration: 0.85, ease: 'power3.out', delay: 0.45 });
      window.gsap.from('#heroBusCard', { y: 28, opacity: 0, duration: 0.9, ease: 'power3.out', delay: 0.55 });
    }
  }

  /* =========================================================================
     11. SIMULATION TICK & EVENT BINDING
     ========================================================================= */
  let lastFrame = performance.now();
  function tick(now) {
    const dt = Math.min(0.25, (now - lastFrame) / 1000);
    lastFrame = now;
    const route = getRoute();

    if (state.demoRunning) {
      const spd = getSpeedKmh(route);
      const demoKmPerSec = (spd / 3600) * 16;
      state.progressKm += demoKmPerSec * dt;
      if (state.progressKm >= route.totalKm) state.progressKm = 0.4;
      updateLiveTelemetry();
    }
    requestAnimationFrame(tick);
  }

  function bindUI() {
    // Language Switch
    document.querySelectorAll('[data-set-lang]').forEach(btn => {
      btn.addEventListener('click', () => applyLanguage(btn.getAttribute('data-set-lang')));
    });

    // Mobile Drawer
    const drawer = $('mobileDrawer');
    const toggleDrawer = (open) => {
      drawer.classList.toggle('open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      $('mobileMenuOpen').setAttribute('aria-expanded', String(open));
    };
    $('mobileMenuOpen').addEventListener('click', () => toggleDrawer(true));
    $('mobileMenuClose').addEventListener('click', () => toggleDrawer(false));
    drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggleDrawer(false)));
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('open')) toggleDrawer(false);
    });

    // Problem Story Steps
    document.querySelectorAll('.problem-step').forEach(btn => {
      btn.addEventListener('click', () => renderStoryVisual(Number(btn.getAttribute('data-story'))));
    });

    // Traffic Toggles (Command Map + Planner)
    const toggleTraffic = () => {
      state.heavyTraffic = !state.heavyTraffic;
      updateLiveTelemetry();
    };
    $('cmdTrafficBtn').addEventListener('click', toggleTraffic);
    $('paxTrafficToggle').addEventListener('click', toggleTraffic);

    // Command Map Reset
    $('cmdResetBtn').addEventListener('click', () => {
      state.progressKm = 0.5;
      updateLiveTelemetry();
    });

    // Passenger Planner Inputs
    $('paxStopSelect').addEventListener('change', (e) => {
      state.selectedStopIdx = Number(e.target.value);
      updateLiveTelemetry();
    });

    $('paxWalkRange').addEventListener('input', (e) => {
      state.walkMinutes = Number(e.target.value);
      $('paxWalkReadout').textContent = `${state.walkMinutes} min`;
      updateLiveTelemetry();
    });

    // Conductor Console Controls
    $('condTripBtn').addEventListener('click', () => {
      state.demoRunning = !state.demoRunning;
      updateLiveTelemetry();
    });

    $('condPaxPlus').addEventListener('click', () => {
      state.paxCount = Math.min(45, state.paxCount + 1);
      updateLiveTelemetry();
    });

    $('condPaxMinus').addEventListener('click', () => {
      state.paxCount = Math.max(0, state.paxCount - 1);
      updateLiveTelemetry();
    });

    $('condVoiceBtn').addEventListener('click', () => speakSample(state.lang));

    document.querySelectorAll('[data-speak-sample]').forEach(btn => {
      btn.addEventListener('click', () => {
        const l = btn.getAttribute('data-speak-sample');
        speakSample(l, l === 'hi'
          ? 'अगला स्टॉप: चहेरू एलपीयू गेट, लगभग 7 मिनट में पहुँचेंगे।'
          : 'Next stop: Chaheru LPU Gate, arriving in 7 minutes.');
      });
    });

    // Horizontal Corridor Prev / Next
    const track = $('corridorsTrack');
    $('trackPrevBtn').addEventListener('click', () => track.scrollBy({ left: -520, behavior: 'smooth' }));
    $('trackNextBtn').addEventListener('click', () => track.scrollBy({ left: 520, behavior: 'smooth' }));

    // Google Maps Toggle & GPS Nearest Stop Finder
    $('cmdModeSvg').addEventListener('click', () => {
      state.cmdMapMode = 'svg';
      syncCmdGoogleMaps(false);
    });
    $('cmdModeGmap').addEventListener('click', () => {
      state.cmdMapMode = 'gmap';
      syncCmdGoogleMaps(true);
    });
    $('cmdGmapPinBtn').addEventListener('click', () => {
      state.cmdGmapFocus = 'pin';
      syncCmdGoogleMaps(true);
    });
    $('cmdGmapDirBtn').addEventListener('click', () => {
      state.cmdGmapFocus = 'route';
      syncCmdGoogleMaps(true);
    });
    $('landingDetectGpsBtn').addEventListener('click', () => {
      if (!('geolocation' in navigator)) {
        $('landingGpsStatus').textContent = state.lang === 'hi' ? 'GPS उपलब्ध नहीं' : 'GPS unavailable';
        return;
      }
      $('landingGpsStatus').textContent = state.lang === 'hi' ? 'लोकेशन ली जा रही है...' : 'Locating...';
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          const route = getRoute();
          let bestIdx = 0;
          let minD = Infinity;
          route.stops.forEach((s, i) => {
            const d = haversineKm(latitude, longitude, s.lat, s.lng);
            if (d < minD) { minD = d; bestIdx = i; }
          });
          if (minD <= 30) {
            state.selectedStopIdx = bestIdx;
            $('paxStopSelect').value = String(bestIdx);
            updateLiveTelemetry();
          }
          const stopName = route.stops[bestIdx].name[state.lang];
          $('landingGpsStatus').textContent = `${latitude.toFixed(4)}, ${longitude.toFixed(4)} · ${stopName} (${minD.toFixed(1)} km)`;
        },
        () => {
          $('landingGpsStatus').textContent = state.lang === 'hi' ? 'GPS अनुमति अस्वीकृत' : 'Location permission denied';
        },
        { enableHighAccuracy: true, timeout: 7000, maximumAge: 10000 }
      );
    });
  }

  /* =========================================================================
     12. BOOT
     ========================================================================= */
  bindUI();
  applyLanguage('en');
  initHeroCanvas();
  initMotion();
  requestAnimationFrame(tick);
})();
