/* Webflow interactions (IX3) of the original home page, exported from the Webflow runtime and replayed with GSAP by lib/ix.js.
   Only interactions whose targets exist on the page are kept. Ease numbers use Webflow's table: 0 none, 2 power1.out, 5 power2.out, 6 power2.inOut, 26 expo.out. */
export const HOME_INTERACTIONS = [
 {
  "id": "i-25905296",
  "trigger": {
   "type": "load"
  },
  "conditions": [
   {
    "type": "prefers-reduced-motion",
    "behavior": "skip-to-end",
    "breakpoints": []
   }
  ],
  "duration": null,
  "actions": [
   {
    "id": "lines",
    "targets": [
     {
      "kind": "class",
      "value": "home_hero-line"
     }
    ],
    "timing": {
     "duration": 1.3,
     "position": 2,
     "stagger": {
      "each": 0.12
     },
     "ease": 26
    },
    "tt": 2,
    "props": {
     "yPercent": [
      106,
      0
     ]
    }
   },
   {
    "id": "links",
    "targets": [
     {
      "kind": "class",
      "value": "home_hero-links"
     }
    ],
    "timing": {
     "duration": 1,
     "position": 2.6,
     "ease": 2
    },
    "tt": 2,
    "props": {
     "opacity": [
      "0%",
      "100%"
     ]
    }
   },
   {
    "id": "meta",
    "targets": [
     {
      "kind": "class",
      "value": "home_hero-meta"
     }
    ],
    "timing": {
     "duration": 1,
     "position": 2.8,
     "ease": 2
    },
    "tt": 2,
    "props": {
     "opacity": [
      "0%",
      "100%"
     ]
    }
   }
  ]
 },
 {
  "id": "i-ec7148f4",
  "trigger": {
   "type": "scroll",
   "clamp": false,
   "start": "top bottom",
   "end": "top top",
   "scrub": 1,
   "enter": "play",
   "leave": "none",
   "enterBack": "none",
   "leaveBack": "none",
   "target": "home_over"
  },
  "conditions": [
   {
    "type": "prefers-reduced-motion",
    "behavior": "dont-animate",
    "breakpoints": []
   }
  ],
  "duration": 1,
  "actions": [
   {
    "id": "img",
    "targets": [
     {
      "kind": "class",
      "value": "home_hero-image"
     }
    ],
    "timing": {
     "duration": 1,
     "position": 0,
     "ease": 0
    },
    "tt": 0,
    "props": {
     "scale": [
      null,
      1.1
     ]
    }
   },
   {
    "id": "veil",
    "targets": [
     {
      "kind": "class",
      "value": "home_hero-veil"
     }
    ],
    "timing": {
     "duration": 1,
     "position": 0,
     "ease": 0
    },
    "tt": 0,
    "props": {
     "opacity": [
      null,
      "30%"
     ]
    }
   }
  ]
 },
 {
  "id": "i-b5cf58cd",
  "trigger": {
   "type": "scroll",
   "clamp": false,
   "start": "top bottom",
   "end": "top 38%",
   "scrub": 0.4,
   "enter": "play",
   "leave": "none",
   "enterBack": "none",
   "leaveBack": "none",
   "target": "home_over"
  },
  "conditions": [
   {
    "type": "prefers-reduced-motion",
    "behavior": "dont-animate",
    "breakpoints": []
   }
  ],
  "duration": 1,
  "actions": [
   {
    "id": "fb",
    "targets": [
     {
      "kind": "class",
      "value": "home_fog-back"
     }
    ],
    "timing": {
     "duration": 1,
     "position": 0,
     "ease": 2
    },
    "tt": 2,
    "props": {
     "yPercent": [
      0,
      -100
     ],
     "xPercent": [
      1.5,
      -3
     ]
    }
   },
   {
    "id": "ff",
    "targets": [
     {
      "kind": "class",
      "value": "home_fog-front"
     }
    ],
    "timing": {
     "duration": 1,
     "position": 0,
     "ease": 0
    },
    "tt": 2,
    "props": {
     "yPercent": [
      0,
      -100
     ],
     "xPercent": [
      -1.5,
      3
     ]
    }
   },
   {
    "id": "fade",
    "targets": [
     {
      "kind": "class",
      "value": "home_over-fade"
     }
    ],
    "timing": {
     "duration": 0.12,
     "position": 0,
     "ease": 0
    },
    "tt": 2,
    "props": {
     "opacity": [
      "0%",
      "100%"
     ]
    }
   }
  ]
 },
 {
  "id": "i-2f4bb67c",
  "trigger": {
   "type": "scroll",
   "clamp": false,
   "start": "top top",
   "end": "bottom bottom",
   "scrub": 1.2,
   "enter": "play",
   "leave": "none",
   "enterBack": "none",
   "leaveBack": "none",
   "target": "home_work"
  },
  "conditions": [
   {
    "type": "prefers-reduced-motion",
    "behavior": "dont-animate",
    "breakpoints": []
   }
  ],
  "duration": 1,
  "actions": [
   {
    "id": "side0",
    "targets": [
     {
      "kind": "inst",
      "value": "710471b5-2de7-e119-38e7-c4d36c24b97b"
     }
    ],
    "timing": {
     "duration": 0.62,
     "position": 0.06,
     "ease": 6
    },
    "tt": 2,
    "props": {
     "x": [
      "0vw",
      "-60vw"
     ],
     "y": [
      "0vh",
      "-30vh"
     ],
     "rotation": [
      -7,
      0
     ]
    }
   },
   {
    "id": "side1",
    "targets": [
     {
      "kind": "inst",
      "value": "710471b5-2de7-e119-38e7-c4d36c24b97e"
     }
    ],
    "timing": {
     "duration": 0.62,
     "position": 0.06,
     "ease": 6
    },
    "tt": 2,
    "props": {
     "x": [
      "0vw",
      "46.5vw"
     ],
     "y": [
      "0vh",
      "-43.5vh"
     ],
     "rotation": [
      5,
      0
     ]
    }
   },
   {
    "id": "side2",
    "targets": [
     {
      "kind": "inst",
      "value": "710471b5-2de7-e119-38e7-c4d36c24b981"
     }
    ],
    "timing": {
     "duration": 0.62,
     "position": 0.06,
     "ease": 6
    },
    "tt": 2,
    "props": {
     "x": [
      "0vw",
      "54vw"
     ],
     "y": [
      "0vh",
      "7.5vh"
     ],
     "rotation": [
      8,
      0
     ]
    }
   },
   {
    "id": "side3",
    "targets": [
     {
      "kind": "inst",
      "value": "710471b5-2de7-e119-38e7-c4d36c24b984"
     }
    ],
    "timing": {
     "duration": 0.62,
     "position": 0.06,
     "ease": 6
    },
    "tt": 2,
    "props": {
     "x": [
      "0vw",
      "-63vw"
     ],
     "y": [
      "0vh",
      "40.5vh"
     ],
     "rotation": [
      6,
      0
     ]
    }
   },
   {
    "id": "side4",
    "targets": [
     {
      "kind": "inst",
      "value": "710471b5-2de7-e119-38e7-c4d36c24b987"
     }
    ],
    "timing": {
     "duration": 0.62,
     "position": 0.06,
     "ease": 6
    },
    "tt": 2,
    "props": {
     "x": [
      "0vw",
      "30vw"
     ],
     "y": [
      "0vh",
      "48vh"
     ],
     "rotation": [
      -5,
      0
     ]
    }
   },
   {
    "id": "sidefade",
    "targets": [
     {
      "kind": "inst",
      "value": "710471b5-2de7-e119-38e7-c4d36c24b97b"
     },
     {
      "kind": "inst",
      "value": "710471b5-2de7-e119-38e7-c4d36c24b97e"
     },
     {
      "kind": "inst",
      "value": "710471b5-2de7-e119-38e7-c4d36c24b981"
     },
     {
      "kind": "inst",
      "value": "710471b5-2de7-e119-38e7-c4d36c24b984"
     },
     {
      "kind": "inst",
      "value": "710471b5-2de7-e119-38e7-c4d36c24b987"
     }
    ],
    "timing": {
     "duration": 0.16,
     "position": 0.38,
     "ease": 0
    },
    "tt": 0,
    "props": {
     "opacity": [
      null,
      "0%"
     ]
    }
   },
   {
    "id": "title",
    "targets": [
     {
      "kind": "class",
      "value": "home_work-title"
     }
    ],
    "timing": {
     "duration": 0.17,
     "position": 0.03,
     "ease": 0
    },
    "tt": 0,
    "props": {
     "opacity": [
      null,
      "0%"
     ],
     "y": [
      null,
      -40
     ]
    }
   },
   {
    "id": "capin",
    "targets": [
     {
      "kind": "class",
      "value": "home_work-caption"
     }
    ],
    "timing": {
     "duration": 0.12,
     "position": 0.7,
     "ease": 0
    },
    "tt": 2,
    "props": {
     "opacity": [
      "0%",
      "100%"
     ]
    }
   },
   {
    "id": "capy",
    "targets": [
     {
      "kind": "class",
      "value": "home_work-caption"
     }
    ],
    "timing": {
     "duration": 0.16,
     "position": 0.7,
     "ease": 5
    },
    "tt": 2,
    "props": {
     "y": [
      24,
      0
     ]
    }
   },
   {
    "id": "pad",
    "targets": [
     {
      "kind": "class",
      "value": "home_work-caption"
     }
    ],
    "timing": {
     "duration": 0.14,
     "position": 0.86,
     "ease": 0
    },
    "tt": 0,
    "props": {
     "opacity": [
      null,
      "100%"
     ]
    }
   }
  ]
 },
 {
  "id": "i-56215ef3",
  "trigger": {
   "type": "scroll",
   "clamp": false,
   "start": "top top",
   "end": "bottom bottom",
   "scrub": 1.2,
   "enter": "play",
   "leave": "none",
   "enterBack": "none",
   "leaveBack": "none",
   "target": "home_work"
  },
  "conditions": [
   {
    "type": "prefers-reduced-motion",
    "behavior": "dont-animate",
    "breakpoints": []
   },
   {
    "type": "breakpoint",
    "behavior": "dont-animate",
    "breakpoints": [
     "small",
     "tiny"
    ]
   }
  ],
  "duration": null,
  "actions": [
   {
    "id": "main",
    "targets": [
     {
      "kind": "class",
      "value": "home_card-main"
     }
    ],
    "timing": {
     "duration": 0.62,
     "position": 0.06,
     "ease": 6
    },
    "tt": 2,
    "props": {
     "scale": [
      1,
      2.3
     ],
     "rotation": [
      -1.5,
      0
     ]
    }
   },
   {
    "id": "hold",
    "targets": [
     {
      "kind": "class",
      "value": "home_card-main"
     }
    ],
    "timing": {
     "duration": 0.32,
     "position": 0.68,
     "ease": 0
    },
    "tt": 0,
    "props": {
     "scale": [
      null,
      2.3
     ]
    }
   }
  ]
 },
 {
  "id": "i-8ae389e2",
  "trigger": {
   "type": "scroll",
   "clamp": false,
   "start": "top top",
   "end": "bottom bottom",
   "scrub": 1.2,
   "enter": "play",
   "leave": "none",
   "enterBack": "none",
   "leaveBack": "none",
   "target": "home_work"
  },
  "conditions": [
   {
    "type": "prefers-reduced-motion",
    "behavior": "dont-animate",
    "breakpoints": []
   },
   {
    "type": "breakpoint",
    "behavior": "dont-animate",
    "breakpoints": [
     "main",
     "medium"
    ]
   }
  ],
  "duration": null,
  "actions": [
   {
    "id": "main",
    "targets": [
     {
      "kind": "class",
      "value": "home_card-main"
     }
    ],
    "timing": {
     "duration": 0.62,
     "position": 0.06,
     "ease": 6
    },
    "tt": 2,
    "props": {
     "scale": [
      1,
      1.64
     ],
     "rotation": [
      -1.5,
      0
     ]
    }
   },
   {
    "id": "hold",
    "targets": [
     {
      "kind": "class",
      "value": "home_card-main"
     }
    ],
    "timing": {
     "duration": 0.32,
     "position": 0.68,
     "ease": 0
    },
    "tt": 0,
    "props": {
     "scale": [
      null,
      1.64
     ]
    }
   }
  ]
 }
];
