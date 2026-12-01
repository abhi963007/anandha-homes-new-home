(() => {
  var t = {
      9397: function () {
        function t() {
          let t = Webflow.require("ix3");
          t.ready().then(() => {
            let e = t.getInstance();
            e &&
              (e.setFeatures({ timelineGroups: !1 }),
              e.register(
                [
                  {
                    id: "i-25905296",
                    scope: {
                      type: "pages",
                      value: ["6b034c4a9157c78bef93d055"],
                    },
                    triggers: [
                      ["wf:load", { control: "play", controlType: "load" }],
                    ],
                    timelineIds: ["t-4fa22233"],
                    conditionalPlayback: [
                      {
                        type: "prefers-reduced-motion",
                        behavior: "skip-to-end",
                        breakpoints: [],
                      },
                    ],
                    deleted: !1,
                  },
                  {
                    id: "i-ec7148f4",
                    scope: {
                      type: "pages",
                      value: ["6b034c4a9157c78bef93d055"],
                    },
                    triggers: [
                      [
                        "wf:scroll",
                        {
                          controlType: "scroll",
                          scrollTriggerConfig: {
                            clamp: !1,
                            start: "top top",
                            end: "bottom top",
                            scrub: 1,
                            enter: "play",
                            leave: "none",
                            enterBack: "none",
                            leaveBack: "none",
                          },
                        },
                        [
                          "wf:class",
                          ["home_hero"],
                          { relationship: "none", firstMatchOnly: !1 },
                        ],
                      ],
                    ],
                    timelineIds: ["t-f94a923a"],
                    conditionalPlayback: [
                      {
                        type: "prefers-reduced-motion",
                        behavior: "dont-animate",
                        breakpoints: [],
                      },
                    ],
                    deleted: !1,
                  },
                  {
                    id: "i-893e12a5",
                    scope: {
                      type: "pages",
                      value: ["6b034c4a9157c78bef93d055"],
                    },
                    triggers: [
                      [
                        "wf:scroll",
                        {
                          controlType: "scroll",
                          scrollTriggerConfig: {
                            clamp: !1,
                            start: "top top",
                            end: "bottom bottom",
                            scrub: 1.2,
                            enter: "play",
                            leave: "none",
                            enterBack: "none",
                            leaveBack: "none",
                          },
                        },
                        [
                          "wf:class",
                          ["homep_projects"],
                          { relationship: "none", firstMatchOnly: !1 },
                        ],
                      ],
                    ],
                    timelineIds: ["t-7055e5d1"],
                    conditionalPlayback: [
                      {
                        type: "prefers-reduced-motion",
                        behavior: "dont-animate",
                        breakpoints: [],
                      },
                    ],
                    deleted: !1,
                  },
                  {
                    id: "i-d96bf3a7",
                    scope: {
                      type: "pages",
                      value: ["6b034c4a9157c78bef93d055"],
                    },
                    triggers: [
                      [
                        "wf:scroll",
                        {
                          controlType: "scroll",
                          scrollTriggerConfig: {
                            clamp: !1,
                            start: "top -88%",
                            end: "bottom top",
                            enter: "play",
                            leave: "none",
                            enterBack: "none",
                            leaveBack: "reverse",
                          },
                        },
                        [
                          "wf:class",
                          ["homep_projects"],
                          { relationship: "none", firstMatchOnly: !1 },
                        ],
                      ],
                    ],
                    timelineIds: ["t-9fa7a1cf"],
                    deleted: !1,
                  },
                  {
                    id: "i-61ced28c",
                    scope: {
                      type: "pages",
                      value: ["6b034c4a9157c78bef93d055"],
                    },
                    triggers: [
                      [
                        "wf:scroll",
                        {
                          controlType: "scroll",
                          scrollTriggerConfig: {
                            clamp: !1,
                            start: "top -88%",
                            end: "top -182%",
                            enter: "play",
                            leave: "reverse",
                            enterBack: "play",
                            leaveBack: "reverse",
                          },
                        },
                        [
                          "wf:class",
                          ["homep_projects"],
                          { relationship: "none", firstMatchOnly: !1 },
                        ],
                      ],
                    ],
                    timelineIds: ["t-a61a5ce3"],
                    deleted: !1,
                  },
                  {
                    id: "i-9211f0e0",
                    scope: {
                      type: "pages",
                      value: ["6b034c4a9157c78bef93d055"],
                    },
                    triggers: [
                      [
                        "wf:scroll",
                        {
                          controlType: "scroll",
                          scrollTriggerConfig: {
                            clamp: !1,
                            start: "top -182%",
                            end: "bottom top",
                            enter: "play",
                            leave: "none",
                            enterBack: "none",
                            leaveBack: "reverse",
                          },
                        },
                        [
                          "wf:class",
                          ["homep_projects"],
                          { relationship: "none", firstMatchOnly: !1 },
                        ],
                      ],
                    ],
                    timelineIds: ["t-40ab9480"],
                    deleted: !1,
                  },
                  {
                    id: "i-85932a27",
                    scope: {
                      type: "pages",
                      value: ["6b034c4a9157c78bef93d055"],
                    },
                    triggers: [
                      [
                        "wf:scroll",
                        {
                          controlType: "scroll",
                          scrollTriggerConfig: {
                            clamp: !1,
                            start: "top top",
                            end: "bottom bottom",
                            scrub: 1.2,
                            enter: "play",
                            leave: "none",
                            enterBack: "none",
                            leaveBack: "none",
                          },
                        },
                        [
                          "wf:class",
                          ["homep_light"],
                          { relationship: "none", firstMatchOnly: !1 },
                        ],
                      ],
                    ],
                    timelineIds: ["t-2072bdee"],
                    conditionalPlayback: [
                      {
                        type: "prefers-reduced-motion",
                        behavior: "skip-to-end",
                        breakpoints: [],
                      },
                    ],
                    deleted: !1,
                  },
                  {
                    id: "i-b5cf58cd",
                    scope: {
                      type: "pages",
                      value: ["6b034c4a9157c78bef93d055"],
                    },
                    triggers: [
                      [
                        "wf:scroll",
                        {
                          controlType: "scroll",
                          scrollTriggerConfig: {
                            clamp: !1,
                            start: "top top",
                            end: "62% top",
                            scrub: 0.4,
                            enter: "play",
                            leave: "none",
                            enterBack: "none",
                            leaveBack: "none",
                          },
                        },
                        [
                          "wf:class",
                          ["home_hero"],
                          { relationship: "none", firstMatchOnly: !1 },
                        ],
                      ],
                    ],
                    timelineIds: ["t-f12d1c73"],
                    conditionalPlayback: [
                      {
                        type: "prefers-reduced-motion",
                        behavior: "dont-animate",
                        breakpoints: [],
                      },
                    ],
                    deleted: !1,
                  },
                  {
                    id: "i-2f4bb67c",
                    scope: {
                      type: "pages",
                      value: ["6b034c4a9157c78bef93d055"],
                    },
                    triggers: [
                      [
                        "wf:scroll",
                        {
                          controlType: "scroll",
                          scrollTriggerConfig: {
                            clamp: !1,
                            start: "top top",
                            end: "bottom bottom",
                            scrub: 1.2,
                            enter: "play",
                            leave: "none",
                            enterBack: "none",
                            leaveBack: "none",
                          },
                        },
                        [
                          "wf:class",
                          ["home_work"],
                          { relationship: "none", firstMatchOnly: !1 },
                        ],
                      ],
                    ],
                    timelineIds: ["t-ef98c70e"],
                    conditionalPlayback: [
                      {
                        type: "prefers-reduced-motion",
                        behavior: "dont-animate",
                        breakpoints: [],
                      },
                    ],
                    deleted: !1,
                  },
                  {
                    id: "i-776d6af0",
                    scope: {
                      type: "pages",
                      value: ["6b034c4a9157c78bef93d055"],
                    },
                    triggers: [
                      [
                        "wf:scroll",
                        {
                          controlType: "scroll",
                          scrollTriggerConfig: {
                            clamp: !1,
                            start: "top top",
                            end: "bottom bottom",
                            scrub: 1.2,
                            enter: "play",
                            leave: "none",
                            enterBack: "none",
                            leaveBack: "none",
                          },
                        },
                        [
                          "wf:class",
                          ["home_studio"],
                          { relationship: "none", firstMatchOnly: !1 },
                        ],
                      ],
                    ],
                    timelineIds: ["t-cbd62697"],
                    conditionalPlayback: [
                      {
                        type: "prefers-reduced-motion",
                        behavior: "dont-animate",
                        breakpoints: [],
                      },
                    ],
                    deleted: !1,
                  },
                  {
                    id: "i-ce6629df",
                    scope: {
                      type: "pages",
                      value: ["6b034c4a9157c78bef93d055"],
                    },
                    triggers: [
                      [
                        "wf:scroll",
                        {
                          controlType: "scroll",
                          scrollTriggerConfig: {
                            clamp: !1,
                            start: "top top",
                            end: "bottom bottom",
                            scrub: 1.2,
                            enter: "play",
                            leave: "none",
                            enterBack: "none",
                            leaveBack: "none",
                          },
                        },
                        [
                          "wf:class",
                          ["homek_burst"],
                          { relationship: "none", firstMatchOnly: !1 },
                        ],
                      ],
                    ],
                    timelineIds: ["t-d7069b52"],
                    conditionalPlayback: [
                      {
                        type: "prefers-reduced-motion",
                        behavior: "skip-to-end",
                        breakpoints: [],
                      },
                    ],
                    deleted: !1,
                  },
                  {
                    id: "i-f052d1b8",
                    scope: {
                      type: "pages",
                      value: ["6b034c4a9157c78bef93d055"],
                    },
                    triggers: [
                      [
                        "wf:scroll",
                        {
                          controlType: "scroll",
                          scrollTriggerConfig: {
                            clamp: !1,
                            start: "top top",
                            end: "bottom bottom",
                            scrub: 1.2,
                            enter: "play",
                            leave: "none",
                            enterBack: "none",
                            leaveBack: "none",
                          },
                        },
                        [
                          "wf:class",
                          ["homek_orbit"],
                          { relationship: "none", firstMatchOnly: !1 },
                        ],
                      ],
                    ],
                    timelineIds: ["t-f78a3018"],
                    conditionalPlayback: [
                      {
                        type: "prefers-reduced-motion",
                        behavior: "dont-animate",
                        breakpoints: [],
                      },
                    ],
                    deleted: !1,
                  },
                  {
                    id: "i-14272460",
                    scope: {
                      type: "pages",
                      value: ["6b034c4a9157c78bef93d055"],
                    },
                    triggers: [
                      [
                        "wf:scroll",
                        {
                          controlType: "scroll",
                          scrollTriggerConfig: {
                            clamp: !1,
                            start: "top top",
                            end: "bottom bottom",
                            scrub: 1.2,
                            enter: "play",
                            leave: "none",
                            enterBack: "none",
                            leaveBack: "none",
                          },
                        },
                        [
                          "wf:class",
                          ["homek_clients"],
                          { relationship: "none", firstMatchOnly: !1 },
                        ],
                      ],
                    ],
                    timelineIds: ["t-c43fbcfa"],
                    conditionalPlayback: [
                      {
                        type: "prefers-reduced-motion",
                        behavior: "dont-animate",
                        breakpoints: [],
                      },
                    ],
                    deleted: !1,
                  },
                  {
                    id: "i-eaf082a0",
                    scope: {
                      type: "pages",
                      value: ["6b034c4a9157c78bef93d055"],
                    },
                    triggers: [
                      [
                        "wf:scroll",
                        {
                          controlType: "scroll",
                          scrollTriggerConfig: {
                            clamp: !1,
                            start: "top top",
                            end: "bottom bottom",
                            scrub: 1.2,
                            enter: "play",
                            leave: "none",
                            enterBack: "none",
                            leaveBack: "none",
                          },
                        },
                        [
                          "wf:class",
                          ["home_structure"],
                          { relationship: "none", firstMatchOnly: !1 },
                        ],
                      ],
                    ],
                    timelineIds: ["t-d5581440"],
                    conditionalPlayback: [
                      {
                        type: "prefers-reduced-motion",
                        behavior: "dont-animate",
                        breakpoints: [],
                      },
                    ],
                    deleted: !1,
                  },
                  {
                    id: "i-f7c5af78",
                    scope: {
                      type: "pages",
                      value: ["6b034c4a9157c78bef93d055"],
                    },
                    triggers: [
                      [
                        "wf:scroll",
                        {
                          controlType: "scroll",
                          scrollTriggerConfig: {
                            clamp: !1,
                            start: "top top",
                            end: "bottom bottom",
                            scrub: 1.2,
                            enter: "play",
                            leave: "none",
                            enterBack: "none",
                            leaveBack: "none",
                          },
                        },
                        [
                          "wf:class",
                          ["homek_clients"],
                          { relationship: "none", firstMatchOnly: !1 },
                        ],
                      ],
                    ],
                    timelineIds: ["t-a289cfbd"],
                    conditionalPlayback: [
                      {
                        type: "prefers-reduced-motion",
                        behavior: "dont-animate",
                        breakpoints: [],
                      },
                    ],
                    deleted: !1,
                  },
                  {
                    id: "i-5190bf2f",
                    scope: {
                      type: "pages",
                      value: ["6b034c4a9157c78bef93d055"],
                    },
                    triggers: [
                      [
                        "wf:scroll",
                        {
                          controlType: "scroll",
                          scrollTriggerConfig: {
                            clamp: !1,
                            start: "top top",
                            end: "bottom bottom",
                            scrub: 1.2,
                            enter: "play",
                            leave: "none",
                            enterBack: "none",
                            leaveBack: "none",
                          },
                        },
                        [
                          "wf:class",
                          ["home_structure"],
                          { relationship: "none", firstMatchOnly: !1 },
                        ],
                      ],
                    ],
                    timelineIds: ["t-73c03b13"],
                    conditionalPlayback: [
                      {
                        type: "prefers-reduced-motion",
                        behavior: "dont-animate",
                        breakpoints: [],
                      },
                    ],
                    deleted: !1,
                  },
                  {
                    id: "i-56215ef3",
                    scope: {
                      type: "pages",
                      value: ["6b034c4a9157c78bef93d055"],
                    },
                    triggers: [
                      [
                        "wf:scroll",
                        {
                          controlType: "scroll",
                          scrollTriggerConfig: {
                            clamp: !1,
                            start: "top top",
                            end: "bottom bottom",
                            scrub: 1.2,
                            enter: "play",
                            leave: "none",
                            enterBack: "none",
                            leaveBack: "none",
                          },
                        },
                        [
                          "wf:class",
                          ["home_work"],
                          { relationship: "none", firstMatchOnly: !1 },
                        ],
                      ],
                    ],
                    timelineIds: ["t-6cab8ea0"],
                    conditionalPlayback: [
                      {
                        type: "prefers-reduced-motion",
                        behavior: "dont-animate",
                        breakpoints: [],
                      },
                      {
                        type: "breakpoint",
                        behavior: "dont-animate",
                        breakpoints: ["small", "tiny"],
                      },
                    ],
                    deleted: !1,
                  },
                  {
                    id: "i-8ae389e2",
                    scope: {
                      type: "pages",
                      value: ["6b034c4a9157c78bef93d055"],
                    },
                    triggers: [
                      [
                        "wf:scroll",
                        {
                          controlType: "scroll",
                          scrollTriggerConfig: {
                            clamp: !1,
                            start: "top top",
                            end: "bottom bottom",
                            scrub: 1.2,
                            enter: "play",
                            leave: "none",
                            enterBack: "none",
                            leaveBack: "none",
                          },
                        },
                        [
                          "wf:class",
                          ["home_work"],
                          { relationship: "none", firstMatchOnly: !1 },
                        ],
                      ],
                    ],
                    timelineIds: ["t-1b5b2d58"],
                    conditionalPlayback: [
                      {
                        type: "prefers-reduced-motion",
                        behavior: "dont-animate",
                        breakpoints: [],
                      },
                      {
                        type: "breakpoint",
                        behavior: "dont-animate",
                        breakpoints: ["main", "medium"],
                      },
                    ],
                    deleted: !1,
                  },
                  {
                    id: "i-2d244b7c",
                    scope: {
                      type: "pages",
                      value: ["6b034c4a9157c78bef93d055"],
                    },
                    triggers: [
                      ["wf:load", { control: "play", controlType: "load" }],
                    ],
                    timelineIds: ["t-8621690a"],
                    conditionalPlayback: [
                      {
                        type: "prefers-reduced-motion",
                        behavior: "dont-animate",
                        breakpoints: [],
                      },
                    ],
                    deleted: !1,
                  },
                  {
                    id: "i-4b6a0dac",
                    scope: {
                      type: "pages",
                      value: ["6b034c4a9157c78bef93d055"],
                    },
                    triggers: [
                      ["wf:load", { control: "play", controlType: "load" }],
                    ],
                    timelineIds: ["t-8bc5eb9b"],
                    conditionalPlayback: [
                      {
                        type: "prefers-reduced-motion",
                        behavior: "skip-to-end",
                        breakpoints: [],
                      },
                    ],
                    deleted: !1,
                  },
                ],
                [
                  {
                    id: "t-4fa22233",
                    deleted: !1,
                    actions: [
                      {
                        id: "lines",
                        targets: [
                          [
                            "wf:class",
                            ["home_hero-line"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: {
                          duration: 1.3,
                          position: 2,
                          stagger: { each: 0.12 },
                          ease: 26,
                        },
                        tt: 2,
                        properties: { "wf:transform": { yPercent: [106, 0] } },
                      },
                      {
                        id: "links",
                        targets: [
                          [
                            "wf:class",
                            ["home_hero-links"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 1, position: 2.6, ease: 2 },
                        tt: 2,
                        properties: {
                          "wf:transform": { opacity: ["0%", "100%"] },
                        },
                      },
                      {
                        id: "meta",
                        targets: [
                          [
                            "wf:class",
                            ["home_hero-meta"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 1, position: 2.8, ease: 2 },
                        tt: 2,
                        properties: {
                          "wf:transform": { opacity: ["0%", "100%"] },
                        },
                      },
                    ],
                  },
                  {
                    id: "t-f94a923a",
                    deleted: !1,
                    actions: [
                      {
                        id: "img",
                        targets: [
                          [
                            "wf:class",
                            ["home_hero-image"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 1, position: 0, ease: 0 },
                        tt: 0,
                        properties: { "wf:transform": { scale: [null, 1.1] } },
                      },
                      {
                        id: "veil",
                        targets: [
                          [
                            "wf:class",
                            ["home_hero-veil"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 1, position: 0, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "30%"] },
                        },
                      },
                    ],
                    canvasDuration: 1,
                  },
                  {
                    id: "t-7055e5d1",
                    deleted: !1,
                    actions: [
                      {
                        id: "img-scale",
                        targets: [
                          [
                            "wf:class",
                            ["homep_projects-image"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 1, position: 0, ease: 0 },
                        tt: 2,
                        properties: { "wf:transform": { scale: [1.16, 1] } },
                      },
                      {
                        id: "media-2",
                        targets: [
                          [
                            "wf:class",
                            ["homep_projects-media-list"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.16, position: 0.26, ease: 6 },
                        tt: 0,
                        properties: {
                          "wf:transform": { yPercent: [null, -100] },
                        },
                      },
                      {
                        id: "media-3",
                        targets: [
                          [
                            "wf:class",
                            ["homep_projects-media-list"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.16, position: 0.62, ease: 6 },
                        tt: 0,
                        properties: {
                          "wf:transform": { yPercent: [null, -200] },
                        },
                      },
                      {
                        id: "text-2",
                        targets: [
                          [
                            "wf:class",
                            ["homep_project-list"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.12, position: 0.29, ease: 6 },
                        tt: 0,
                        properties: {
                          "wf:transform": { yPercent: [null, -100] },
                        },
                      },
                      {
                        id: "text-3",
                        targets: [
                          [
                            "wf:class",
                            ["homep_project-list"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.12, position: 0.65, ease: 6 },
                        tt: 0,
                        properties: {
                          "wf:transform": { yPercent: [null, -200] },
                        },
                      },
                    ],
                    canvasDuration: 1,
                  },
                  {
                    id: "t-9fa7a1cf",
                    deleted: !1,
                    actions: [
                      {
                        id: "dot1-toggle",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "c722e698-b265-af87-26a5-66e5c6992f3f",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0 },
                        tt: 3,
                        properties: {
                          "wf:class": {
                            class: {
                              operation: "toggleClass",
                              selectors: ["homep_is-active"],
                            },
                          },
                        },
                      },
                    ],
                  },
                  {
                    id: "t-a61a5ce3",
                    deleted: !1,
                    actions: [
                      {
                        id: "dot2-toggle",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "c722e698-b265-af87-26a5-66e5c6992f41",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0 },
                        tt: 3,
                        properties: {
                          "wf:class": {
                            class: {
                              operation: "toggleClass",
                              selectors: ["homep_is-active"],
                            },
                          },
                        },
                      },
                    ],
                  },
                  {
                    id: "t-40ab9480",
                    deleted: !1,
                    actions: [
                      {
                        id: "dot3-toggle",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "c722e698-b265-af87-26a5-66e5c6992f43",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0 },
                        tt: 3,
                        properties: {
                          "wf:class": {
                            class: {
                              operation: "toggleClass",
                              selectors: ["homep_is-active"],
                            },
                          },
                        },
                      },
                    ],
                  },
                  {
                    id: "t-2072bdee",
                    deleted: !1,
                    actions: [
                      {
                        id: "window-open",
                        targets: [
                          [
                            "wf:class",
                            ["homep_window"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.36, position: 0.06, ease: 6 },
                        tt: 2,
                        properties: { "wf:transform": { scale: [0.4, 1] } },
                      },
                      {
                        id: "quote-out",
                        targets: [
                          [
                            "wf:class",
                            ["homep_light-quote"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.16, position: 0.16, ease: 5 },
                        tt: 0,
                        properties: {
                          "wf:transform": {
                            opacity: [null, "0%"],
                            yPercent: [null, -30],
                          },
                        },
                      },
                      {
                        id: "caption-in",
                        targets: [
                          [
                            "wf:class",
                            ["homep_window-caption"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.08, position: 0.42, ease: 0 },
                        tt: 2,
                        properties: {
                          "wf:transform": { opacity: ["0%", "100%"] },
                        },
                      },
                      {
                        id: "clock-1",
                        targets: [
                          [
                            "wf:class",
                            ["homep_clock-track"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.03, position: 0.55, ease: 6 },
                        tt: 0,
                        properties: {
                          "wf:transform": { yPercent: [null, -20] },
                        },
                      },
                      {
                        id: "clock-2",
                        targets: [
                          [
                            "wf:class",
                            ["homep_clock-track"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.03, position: 0.69, ease: 6 },
                        tt: 0,
                        properties: {
                          "wf:transform": { yPercent: [null, -40] },
                        },
                      },
                      {
                        id: "clock-3",
                        targets: [
                          [
                            "wf:class",
                            ["homep_clock-track"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.03, position: 0.82, ease: 6 },
                        tt: 0,
                        properties: {
                          "wf:transform": { yPercent: [null, -60] },
                        },
                      },
                      {
                        id: "clock-4",
                        targets: [
                          [
                            "wf:class",
                            ["homep_clock-track"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.03, position: 0.95, ease: 6 },
                        tt: 0,
                        properties: {
                          "wf:transform": { yPercent: [null, -80] },
                        },
                      },
                      {
                        id: "sun-am-out",
                        targets: [
                          [
                            "wf:class",
                            ["homep_sun-am"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.1, position: 0.56, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "0%"] },
                        },
                      },
                      {
                        id: "sun-noon-in",
                        targets: [
                          [
                            "wf:class",
                            ["homep_sun-noon"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.1, position: 0.52, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "100%"] },
                        },
                      },
                      {
                        id: "sun-noon-out",
                        targets: [
                          [
                            "wf:class",
                            ["homep_sun-noon"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.1, position: 0.8, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "0%"] },
                        },
                      },
                      {
                        id: "sun-pm-in",
                        targets: [
                          [
                            "wf:class",
                            ["homep_sun-pm"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.1, position: 0.78, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "100%"] },
                        },
                      },
                      {
                        id: "shade-am-out",
                        targets: [
                          [
                            "wf:class",
                            ["homep_shade-am"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.26, position: 0.44, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "0%"] },
                        },
                      },
                      {
                        id: "shade-pm-in",
                        targets: [
                          [
                            "wf:class",
                            ["homep_shade-pm"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.28, position: 0.72, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "100%"] },
                        },
                      },
                    ],
                    canvasDuration: 1,
                  },
                  {
                    id: "t-f12d1c73",
                    deleted: !1,
                    actions: [
                      {
                        id: "fb",
                        targets: [
                          [
                            "wf:class",
                            ["home_fog-back"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 1, position: 0, ease: 2 },
                        tt: 2,
                        properties: {
                          "wf:transform": {
                            yPercent: [0, -100],
                            xPercent: [1.5, -3],
                          },
                        },
                      },
                      {
                        id: "ff",
                        targets: [
                          [
                            "wf:class",
                            ["home_fog-front"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 1, position: 0, ease: 0 },
                        tt: 2,
                        properties: {
                          "wf:transform": {
                            yPercent: [0, -100],
                            xPercent: [-1.5, 3],
                          },
                        },
                      },
                      {
                        id: "fade",
                        targets: [
                          [
                            "wf:class",
                            ["home_over-fade"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.12, position: 0, ease: 0 },
                        tt: 2,
                        properties: {
                          "wf:transform": { opacity: ["0%", "100%"] },
                        },
                      },
                    ],
                    canvasDuration: 1,
                  },
                  {
                    id: "t-ef98c70e",
                    deleted: !1,
                    actions: [
                      {
                        id: "side0",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "710471b5-2de7-e119-38e7-c4d36c24b97b",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.62, position: 0.06, ease: 6 },
                        tt: 2,
                        properties: {
                          "wf:transform": {
                            x: ["0vw", "-60vw"],
                            y: ["0vh", "-30vh"],
                            rotation: [-7, 0],
                          },
                        },
                      },
                      {
                        id: "side1",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "710471b5-2de7-e119-38e7-c4d36c24b97e",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.62, position: 0.06, ease: 6 },
                        tt: 2,
                        properties: {
                          "wf:transform": {
                            x: ["0vw", "46.5vw"],
                            y: ["0vh", "-43.5vh"],
                            rotation: [5, 0],
                          },
                        },
                      },
                      {
                        id: "side2",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "710471b5-2de7-e119-38e7-c4d36c24b981",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.62, position: 0.06, ease: 6 },
                        tt: 2,
                        properties: {
                          "wf:transform": {
                            x: ["0vw", "54vw"],
                            y: ["0vh", "7.5vh"],
                            rotation: [8, 0],
                          },
                        },
                      },
                      {
                        id: "side3",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "710471b5-2de7-e119-38e7-c4d36c24b984",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.62, position: 0.06, ease: 6 },
                        tt: 2,
                        properties: {
                          "wf:transform": {
                            x: ["0vw", "-63vw"],
                            y: ["0vh", "40.5vh"],
                            rotation: [6, 0],
                          },
                        },
                      },
                      {
                        id: "side4",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "710471b5-2de7-e119-38e7-c4d36c24b987",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.62, position: 0.06, ease: 6 },
                        tt: 2,
                        properties: {
                          "wf:transform": {
                            x: ["0vw", "30vw"],
                            y: ["0vh", "48vh"],
                            rotation: [-5, 0],
                          },
                        },
                      },
                      {
                        id: "sidefade",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "710471b5-2de7-e119-38e7-c4d36c24b97b",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "710471b5-2de7-e119-38e7-c4d36c24b97e",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "710471b5-2de7-e119-38e7-c4d36c24b981",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "710471b5-2de7-e119-38e7-c4d36c24b984",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "710471b5-2de7-e119-38e7-c4d36c24b987",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.16, position: 0.38, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "0%"] },
                        },
                      },
                      {
                        id: "title",
                        targets: [
                          [
                            "wf:class",
                            ["home_work-title"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.17, position: 0.03, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": {
                            opacity: [null, "0%"],
                            y: [null, -40],
                          },
                        },
                      },
                      {
                        id: "capin",
                        targets: [
                          [
                            "wf:class",
                            ["home_work-caption"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.12, position: 0.7, ease: 0 },
                        tt: 2,
                        properties: {
                          "wf:transform": { opacity: ["0%", "100%"] },
                        },
                      },
                      {
                        id: "capy",
                        targets: [
                          [
                            "wf:class",
                            ["home_work-caption"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.16, position: 0.7, ease: 5 },
                        tt: 2,
                        properties: { "wf:transform": { y: [24, 0] } },
                      },
                      {
                        id: "pad",
                        targets: [
                          [
                            "wf:class",
                            ["home_work-caption"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.14, position: 0.86, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "100%"] },
                        },
                      },
                    ],
                    canvasDuration: 1,
                  },
                  {
                    id: "t-cbd62697",
                    deleted: !1,
                    actions: [
                      {
                        id: "words",
                        targets: [
                          [
                            "wf:class",
                            ["home_say-text"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: {
                          duration: 0.0751,
                          position: 0.05,
                          stagger: { each: 0.0313 },
                          ease: 0,
                        },
                        tt: 2,
                        properties: {
                          "wf:transform": { opacity: ["16%", "100%"] },
                        },
                        splitText: { type: "words" },
                      },
                      {
                        id: "chip",
                        targets: [
                          [
                            "wf:class",
                            ["home_chip"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.28, position: 0.02, ease: 5 },
                        tt: 2,
                        properties: {
                          "wf:transform": { width: ["0em", "1.5em"] },
                        },
                      },
                      {
                        id: "rule",
                        targets: [
                          [
                            "wf:class",
                            ["home_facts-rule"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.25, position: 0.7, ease: 5 },
                        tt: 2,
                        properties: { "wf:transform": { scaleX: [0, 1] } },
                      },
                      {
                        id: "pad",
                        targets: [
                          [
                            "wf:class",
                            ["home_facts-rule"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.05, position: 0.95, ease: 0 },
                        tt: 0,
                        properties: { "wf:transform": { scaleX: [null, 1] } },
                      },
                    ],
                    canvasDuration: 1,
                  },
                  {
                    id: "t-d7069b52",
                    deleted: !1,
                    actions: [
                      {
                        id: "a01",
                        targets: [
                          [
                            "wf:class",
                            ["homek_rays-spin"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 1, position: 0, ease: 0 },
                        tt: 2,
                        properties: { "wf:transform": { rotation: [0, 324] } },
                      },
                      {
                        id: "a02",
                        targets: [
                          [
                            "wf:class",
                            ["homek_rays-spin"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.12, position: 0, ease: 5 },
                        tt: 2,
                        properties: { "wf:transform": { scale: [0.35, 1] } },
                      },
                      {
                        id: "a03",
                        targets: [
                          [
                            "wf:class",
                            ["homek_burst-stick"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.03, position: 0.455, ease: 6 },
                        tt: 2,
                        properties: {
                          "wf:style": {
                            backgroundColor: ["#FFFDF8", "#0E0D0B"],
                          },
                        },
                      },
                      {
                        id: "a04",
                        targets: [
                          [
                            "wf:class",
                            ["homek_burst-stick"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.01, position: 0.465, ease: 0 },
                        tt: 2,
                        properties: {
                          "wf:style": { color: ["#0E0D0B", "#FFFDF8"] },
                        },
                      },
                      {
                        id: "a05",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "aa3c6618-44cb-a0c6-f423-a07944562249",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.06, position: 0.25, ease: 6 },
                        tt: 0,
                        properties: {
                          "wf:transform": {
                            opacity: [null, "0%"],
                            yPercent: [null, -18],
                          },
                        },
                      },
                      {
                        id: "a06",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "aa3c6618-44cb-a0c6-f423-a07944562251",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.01, position: 0.305, ease: 0 },
                        tt: 2,
                        properties: {
                          "wf:transform": { opacity: ["0%", "100%"] },
                        },
                      },
                      {
                        id: "a07",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "aa3c6618-44cb-a0c6-f423-a07944562250",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: {
                          duration: 0.05,
                          position: 0.31,
                          stagger: { amount: 0.045 },
                          ease: 6,
                        },
                        tt: 2,
                        properties: {
                          "wf:transform": {
                            yPercent: [115, 0],
                            rotation: [7, 0],
                          },
                        },
                        splitText: { type: "chars", mask: "chars" },
                      },
                      {
                        id: "a08",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "aa3c6618-44cb-a0c6-f423-a07944562251",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.06, position: 0.59, ease: 6 },
                        tt: 0,
                        properties: {
                          "wf:transform": {
                            opacity: [null, "0%"],
                            yPercent: [null, -18],
                          },
                        },
                      },
                      {
                        id: "a09",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "aa3c6618-44cb-a0c6-f423-a07944562257",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.01, position: 0.645, ease: 0 },
                        tt: 2,
                        properties: {
                          "wf:transform": { opacity: ["0%", "100%"] },
                        },
                      },
                      {
                        id: "a10",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "aa3c6618-44cb-a0c6-f423-a07944562256",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: {
                          duration: 0.05,
                          position: 0.65,
                          stagger: { amount: 0.045 },
                          ease: 6,
                        },
                        tt: 2,
                        properties: {
                          "wf:transform": {
                            yPercent: [115, 0],
                            rotation: [7, 0],
                          },
                        },
                        splitText: { type: "chars", mask: "chars" },
                      },
                    ],
                    canvasDuration: 1,
                  },
                  {
                    id: "t-f78a3018",
                    deleted: !1,
                    actions: [
                      {
                        id: "a11",
                        targets: [
                          [
                            "wf:class",
                            ["homek_ring"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 1, position: 0, ease: 0 },
                        tt: 2,
                        properties: { "wf:transform": { rotation: [0, -450] } },
                      },
                      {
                        id: "a12",
                        targets: [
                          [
                            "wf:class",
                            ["homek_ring"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.13, position: 0.2, ease: 6 },
                        tt: 2,
                        properties: {
                          "wf:transform": {
                            xPercent: [-25, 0],
                            yPercent: [-44, 0],
                            scale: [1.5, 1],
                          },
                        },
                      },
                      {
                        id: "a13",
                        targets: [
                          [
                            "wf:class",
                            ["homek_ring"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.11, position: 0.52, ease: 6 },
                        tt: 0,
                        properties: {
                          "wf:transform": {
                            xPercent: [null, -59],
                            yPercent: [null, 48],
                            scale: [null, 1.16],
                          },
                        },
                      },
                      {
                        id: "a14",
                        targets: [
                          [
                            "wf:class",
                            ["homek_ring"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.07, position: 0.93, ease: 6 },
                        tt: 0,
                        properties: {
                          "wf:transform": {
                            xPercent: [null, -50],
                            yPercent: [null, -113],
                          },
                        },
                      },
                      {
                        id: "a15",
                        targets: [
                          [
                            "wf:class",
                            ["homek_ring-img"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: {
                          duration: 0.04,
                          position: 0,
                          stagger: { amount: 0.06 },
                          ease: 5,
                        },
                        tt: 2,
                        properties: { "wf:transform": { scale: [0, 1] } },
                      },
                      {
                        id: "a16",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "9eaaffdc-c448-5192-fa83-af3455352b52",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: {
                          duration: 0.05,
                          position: 0,
                          stagger: { amount: 0.07 },
                          ease: 6,
                        },
                        tt: 2,
                        properties: { "wf:transform": { yPercent: [112, 0] } },
                        splitText: { type: "words", mask: "words" },
                      },
                      {
                        id: "a17",
                        targets: [
                          [
                            "wf:class",
                            ["homek_orbit-state"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.07, position: 0.17, ease: 6 },
                        tt: 0,
                        properties: {
                          "wf:transform": {
                            opacity: [null, "0%"],
                            yPercent: [null, -12],
                          },
                        },
                      },
                      {
                        id: "a18",
                        targets: [
                          [
                            "wf:class",
                            ["homek_orbit-year"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.04, position: 0.27, ease: 0 },
                        tt: 2,
                        properties: {
                          "wf:transform": { opacity: ["0%", "100%"] },
                        },
                      },
                      {
                        id: "a19",
                        targets: [
                          [
                            "wf:class",
                            ["homek_orbit-year"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.09, position: 0.27, ease: 5 },
                        tt: 2,
                        properties: { "wf:transform": { scale: [0.74, 1] } },
                      },
                      {
                        id: "a20",
                        targets: [
                          [
                            "wf:class",
                            ["homek_orbit-track"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.13, position: 0.27, ease: 5 },
                        tt: 2,
                        properties: {
                          "wf:transform": { yPercent: [-85.714, 0] },
                        },
                      },
                      {
                        id: "a21",
                        targets: [
                          [
                            "wf:class",
                            ["homek_orbit-year"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.055, position: 0.49, ease: 6 },
                        tt: 0,
                        properties: {
                          "wf:transform": {
                            opacity: [null, "0%"],
                            scale: [null, 1.3],
                          },
                        },
                      },
                      {
                        id: "a22",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "9eaaffdc-c448-5192-fa83-af3455352b65",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.04, position: 0.55, ease: 5 },
                        tt: 2,
                        properties: {
                          "wf:transform": {
                            opacity: ["0%", "100%"],
                            yPercent: [40, 0],
                          },
                        },
                      },
                      {
                        id: "a23",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "9eaaffdc-c448-5192-fa83-af3455352b65",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.03, position: 0.62, ease: 4 },
                        tt: 0,
                        properties: {
                          "wf:transform": {
                            opacity: [null, "0%"],
                            yPercent: [null, -40],
                          },
                        },
                      },
                      {
                        id: "a24",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "9eaaffdc-c448-5192-fa83-af3455352b6a",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.04, position: 0.65, ease: 5 },
                        tt: 2,
                        properties: {
                          "wf:transform": {
                            opacity: ["0%", "100%"],
                            yPercent: [40, 0],
                          },
                        },
                      },
                      {
                        id: "a25",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "9eaaffdc-c448-5192-fa83-af3455352b6a",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.03, position: 0.72, ease: 4 },
                        tt: 0,
                        properties: {
                          "wf:transform": {
                            opacity: [null, "0%"],
                            yPercent: [null, -40],
                          },
                        },
                      },
                      {
                        id: "a26",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "9eaaffdc-c448-5192-fa83-af3455352b6f",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.04, position: 0.75, ease: 5 },
                        tt: 2,
                        properties: {
                          "wf:transform": {
                            opacity: ["0%", "100%"],
                            yPercent: [40, 0],
                          },
                        },
                      },
                      {
                        id: "a27",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "9eaaffdc-c448-5192-fa83-af3455352b6f",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.03, position: 0.82, ease: 4 },
                        tt: 0,
                        properties: {
                          "wf:transform": {
                            opacity: [null, "0%"],
                            yPercent: [null, -40],
                          },
                        },
                      },
                      {
                        id: "a28",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "9eaaffdc-c448-5192-fa83-af3455352b74",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.04, position: 0.85, ease: 5 },
                        tt: 2,
                        properties: {
                          "wf:transform": {
                            opacity: ["0%", "100%"],
                            yPercent: [40, 0],
                          },
                        },
                      },
                      {
                        id: "a29",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "9eaaffdc-c448-5192-fa83-af3455352b74",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.03, position: 0.92, ease: 4 },
                        tt: 0,
                        properties: {
                          "wf:transform": {
                            opacity: [null, "0%"],
                            yPercent: [null, -40],
                          },
                        },
                      },
                    ],
                    canvasDuration: 1,
                  },
                  {
                    id: "t-c43fbcfa",
                    deleted: !1,
                    actions: [
                      {
                        id: "a30",
                        targets: [
                          [
                            "wf:class",
                            ["homek_logos"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 1, position: 0, ease: 0 },
                        tt: 2,
                        properties: { "wf:transform": { rotation: [0, 378] } },
                      },
                      {
                        id: "a31",
                        targets: [
                          [
                            "wf:class",
                            ["homek_logos"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.24, position: 0.02, ease: 5 },
                        tt: 2,
                        properties: { "wf:transform": { scale: [0.12, 1] } },
                      },
                      {
                        id: "a32",
                        targets: [
                          [
                            "wf:class",
                            ["homek_logos"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.1, position: 0.9, ease: 6 },
                        tt: 0,
                        properties: {
                          "wf:transform": {
                            scale: [null, 1.7],
                            opacity: [null, "0%"],
                          },
                        },
                      },
                      {
                        id: "a33",
                        targets: [
                          [
                            "wf:class",
                            ["homek_logo"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: {
                          duration: 0.08,
                          position: 0.01,
                          stagger: { amount: 0.1 },
                          ease: 0,
                        },
                        tt: 2,
                        properties: {
                          "wf:transform": { opacity: ["0%", "100%"] },
                        },
                      },
                      {
                        id: "a34",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "8b1b1cb5-9b56-64ac-9602-49456d3e9417",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: {
                          duration: 0.07,
                          position: 0.03,
                          stagger: { amount: 0.14 },
                          ease: 6,
                        },
                        tt: 2,
                        properties: { "wf:transform": { yPercent: [116, 0] } },
                        splitText: { type: "chars", mask: "chars" },
                      },
                      {
                        id: "a35",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "8b1b1cb5-9b56-64ac-9602-49456d3e9417",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.45, position: 0.05, ease: 5 },
                        tt: 2,
                        properties: { "wf:transform": { scale: [1.06, 1] } },
                      },
                      {
                        id: "a36",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "8b1b1cb5-9b56-64ac-9602-49456d3e9417",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.08, position: 0.86, ease: 6 },
                        tt: 0,
                        properties: {
                          "wf:transform": {
                            opacity: [null, "0%"],
                            yPercent: [null, -6],
                          },
                        },
                      },
                    ],
                    canvasDuration: 1,
                  },
                  {
                    id: "t-d5581440",
                    deleted: !1,
                    actions: [
                      {
                        id: "bg",
                        targets: [
                          [
                            "wf:class",
                            ["home_structure-stick"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.09, position: 0.01, ease: 6 },
                        tt: 2,
                        properties: {
                          "wf:style": {
                            backgroundColor: ["#E7E0D3", "#14324A"],
                            color: ["#22201C", "#F3EEE4"],
                          },
                        },
                      },
                      {
                        id: "house1",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f36",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.1, position: 0.1, ease: 6 },
                        tt: 2,
                        properties: {
                          "wf:transform": {
                            yPercent: [0, 18.92],
                            xPercent: [0, -2.93],
                          },
                        },
                      },
                      {
                        id: "house2",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f36",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.72, position: 0.2, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { xPercent: [null, 2.93] },
                        },
                      },
                      {
                        id: "house3",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f36",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.08, position: 0.92, ease: 6 },
                        tt: 0,
                        properties: {
                          "wf:transform": {
                            xPercent: [null, 0],
                            yPercent: [null, 0],
                          },
                        },
                      },
                      {
                        id: "lift1",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7efd",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.1, position: 0.1, ease: 6 },
                        tt: 2,
                        properties: {
                          "wf:transform": { yPercent: [0, -8.13] },
                        },
                      },
                      {
                        id: "drop1",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7efd",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.08, position: 0.92, ease: 6 },
                        tt: 0,
                        properties: { "wf:transform": { yPercent: [null, 0] } },
                      },
                      {
                        id: "lift2",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f0b",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.1, position: 0.1, ease: 6 },
                        tt: 2,
                        properties: {
                          "wf:transform": { yPercent: [0, -16.27] },
                        },
                      },
                      {
                        id: "drop2",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f0b",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.08, position: 0.92, ease: 6 },
                        tt: 0,
                        properties: { "wf:transform": { yPercent: [null, 0] } },
                      },
                      {
                        id: "lift3",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f19",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.1, position: 0.1, ease: 6 },
                        tt: 2,
                        properties: {
                          "wf:transform": { yPercent: [0, -24.41] },
                        },
                      },
                      {
                        id: "drop3",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f19",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.08, position: 0.92, ease: 6 },
                        tt: 0,
                        properties: { "wf:transform": { yPercent: [null, 0] } },
                      },
                      {
                        id: "lift4",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f25",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.1, position: 0.1, ease: 6 },
                        tt: 2,
                        properties: {
                          "wf:transform": { yPercent: [0, -32.54] },
                        },
                      },
                      {
                        id: "drop4",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f25",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.08, position: 0.92, ease: 6 },
                        tt: 0,
                        properties: { "wf:transform": { yPercent: [null, 0] } },
                      },
                      {
                        id: "lift5",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f35",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.1, position: 0.1, ease: 6 },
                        tt: 2,
                        properties: {
                          "wf:transform": { yPercent: [0, -40.67] },
                        },
                      },
                      {
                        id: "drop5",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f35",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.08, position: 0.92, ease: 6 },
                        tt: 0,
                        properties: { "wf:transform": { yPercent: [null, 0] } },
                      },
                      {
                        id: "so0",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "7f885f5d-c91b-b309-03d0-2d7a78b0fd37",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.18, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "0%"] },
                        },
                      },
                      {
                        id: "si0",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "7f885f5d-c91b-b309-03d0-2d7a78b0fd3c",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.18, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "100%"] },
                        },
                      },
                      {
                        id: "do0",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "c13de3f8-6ff4-e708-6893-5547d4c169f0",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.18, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "0%"] },
                        },
                      },
                      {
                        id: "di0",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "c13de3f8-6ff4-e708-6893-5547d4c169f2",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.18, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "100%"] },
                        },
                      },
                      {
                        id: "dim0",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7efd",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f0b",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f19",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f25",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f35",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.18, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "25%"] },
                        },
                      },
                      {
                        id: "tagi0",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7eec",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.18, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "100%"] },
                        },
                      },
                      {
                        id: "rail0",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "1dc19823-24db-fd05-87ae-7eee9340be5d",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.18, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "100%"] },
                        },
                      },
                      {
                        id: "so1",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "7f885f5d-c91b-b309-03d0-2d7a78b0fd3c",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.3033, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "0%"] },
                        },
                      },
                      {
                        id: "si1",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "7f885f5d-c91b-b309-03d0-2d7a78b0fd41",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.3033, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "100%"] },
                        },
                      },
                      {
                        id: "do1",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "c13de3f8-6ff4-e708-6893-5547d4c169f2",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.3033, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "0%"] },
                        },
                      },
                      {
                        id: "di1",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "c13de3f8-6ff4-e708-6893-5547d4c169f4",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.3033, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "100%"] },
                        },
                      },
                      {
                        id: "dim1",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7eef",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.3033, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "25%"] },
                        },
                      },
                      {
                        id: "lit1",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7efd",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.3033, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "100%"] },
                        },
                      },
                      {
                        id: "tago1",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7eec",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.3033, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "0%"] },
                        },
                      },
                      {
                        id: "tagi1",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7efa",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.3033, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "100%"] },
                        },
                      },
                      {
                        id: "rail1",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "1dc19823-24db-fd05-87ae-7eee9340be5e",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.3033, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "100%"] },
                        },
                      },
                      {
                        id: "so2",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "7f885f5d-c91b-b309-03d0-2d7a78b0fd41",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.4267, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "0%"] },
                        },
                      },
                      {
                        id: "si2",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "7f885f5d-c91b-b309-03d0-2d7a78b0fd46",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.4267, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "100%"] },
                        },
                      },
                      {
                        id: "do2",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "c13de3f8-6ff4-e708-6893-5547d4c169f4",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.4267, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "0%"] },
                        },
                      },
                      {
                        id: "di2",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "c13de3f8-6ff4-e708-6893-5547d4c169f6",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.4267, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "100%"] },
                        },
                      },
                      {
                        id: "dim2",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7efd",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.4267, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "25%"] },
                        },
                      },
                      {
                        id: "lit2",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f0b",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.4267, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "100%"] },
                        },
                      },
                      {
                        id: "tago2",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7efa",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.4267, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "0%"] },
                        },
                      },
                      {
                        id: "tagi2",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f08",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.4267, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "100%"] },
                        },
                      },
                      {
                        id: "rail2",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "1dc19823-24db-fd05-87ae-7eee9340be5f",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.4267, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "100%"] },
                        },
                      },
                      {
                        id: "so3",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "7f885f5d-c91b-b309-03d0-2d7a78b0fd46",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.55, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "0%"] },
                        },
                      },
                      {
                        id: "si3",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "7f885f5d-c91b-b309-03d0-2d7a78b0fd4b",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.55, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "100%"] },
                        },
                      },
                      {
                        id: "do3",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "c13de3f8-6ff4-e708-6893-5547d4c169f6",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.55, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "0%"] },
                        },
                      },
                      {
                        id: "di3",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "c13de3f8-6ff4-e708-6893-5547d4c169f8",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.55, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "100%"] },
                        },
                      },
                      {
                        id: "dim3",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f0b",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.55, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "25%"] },
                        },
                      },
                      {
                        id: "lit3",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f19",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.55, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "100%"] },
                        },
                      },
                      {
                        id: "tago3",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f08",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.55, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "0%"] },
                        },
                      },
                      {
                        id: "tagi3",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f16",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.55, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "100%"] },
                        },
                      },
                      {
                        id: "rail3",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "1dc19823-24db-fd05-87ae-7eee9340be60",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.55, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "100%"] },
                        },
                      },
                      {
                        id: "so4",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "7f885f5d-c91b-b309-03d0-2d7a78b0fd4b",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.6733, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "0%"] },
                        },
                      },
                      {
                        id: "si4",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "7f885f5d-c91b-b309-03d0-2d7a78b0fd50",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.6733, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "100%"] },
                        },
                      },
                      {
                        id: "do4",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "c13de3f8-6ff4-e708-6893-5547d4c169f8",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.6733, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "0%"] },
                        },
                      },
                      {
                        id: "di4",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "c13de3f8-6ff4-e708-6893-5547d4c169fa",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.6733, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "100%"] },
                        },
                      },
                      {
                        id: "dim4",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f19",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.6733, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "25%"] },
                        },
                      },
                      {
                        id: "lit4",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f25",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.6733, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "100%"] },
                        },
                      },
                      {
                        id: "tago4",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f16",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.6733, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "0%"] },
                        },
                      },
                      {
                        id: "tagi4",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f22",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.6733, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "100%"] },
                        },
                      },
                      {
                        id: "rail4",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "1dc19823-24db-fd05-87ae-7eee9340be61",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.6733, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "100%"] },
                        },
                      },
                      {
                        id: "so5",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "7f885f5d-c91b-b309-03d0-2d7a78b0fd50",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.7967, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "0%"] },
                        },
                      },
                      {
                        id: "si5",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "7f885f5d-c91b-b309-03d0-2d7a78b0fd55",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.7967, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "100%"] },
                        },
                      },
                      {
                        id: "do5",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "c13de3f8-6ff4-e708-6893-5547d4c169fa",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.7967, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "0%"] },
                        },
                      },
                      {
                        id: "di5",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "c13de3f8-6ff4-e708-6893-5547d4c169fc",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.7967, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "100%"] },
                        },
                      },
                      {
                        id: "dim5",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f25",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.7967, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "25%"] },
                        },
                      },
                      {
                        id: "lit5",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f35",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.7967, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "100%"] },
                        },
                      },
                      {
                        id: "tago5",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f22",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.7967, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "0%"] },
                        },
                      },
                      {
                        id: "tagi5",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f32",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.7967, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "100%"] },
                        },
                      },
                      {
                        id: "rail5",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "1dc19823-24db-fd05-87ae-7eee9340be62",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.7967, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "100%"] },
                        },
                      },
                      {
                        id: "so6",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "7f885f5d-c91b-b309-03d0-2d7a78b0fd55",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.92, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "0%"] },
                        },
                      },
                      {
                        id: "si6",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "7f885f5d-c91b-b309-03d0-2d7a78b0fd37",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.92, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "100%"] },
                        },
                      },
                      {
                        id: "do6",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "c13de3f8-6ff4-e708-6893-5547d4c169fc",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.92, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "0%"] },
                        },
                      },
                      {
                        id: "di6",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "c13de3f8-6ff4-e708-6893-5547d4c169f0",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.92, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "100%"] },
                        },
                      },
                      {
                        id: "lit6",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7eef",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7efd",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f0b",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f19",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f25",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f35",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.92, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "100%"] },
                        },
                      },
                      {
                        id: "tago6",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f32",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.92, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "0%"] },
                        },
                      },
                      {
                        id: "railoff",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "1dc19823-24db-fd05-87ae-7eee9340be5d",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "1dc19823-24db-fd05-87ae-7eee9340be5e",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "1dc19823-24db-fd05-87ae-7eee9340be5f",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "1dc19823-24db-fd05-87ae-7eee9340be60",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "1dc19823-24db-fd05-87ae-7eee9340be61",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "1dc19823-24db-fd05-87ae-7eee9340be62",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.92, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:transform": { opacity: [null, "22%"] },
                        },
                      },
                    ],
                    canvasDuration: 1,
                  },
                  {
                    id: "t-a289cfbd",
                    deleted: !1,
                    actions: [
                      {
                        id: "up0",
                        targets: [
                          [
                            "wf:class",
                            ["homek_logo-vantor"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 1, position: 0, ease: 0 },
                        tt: 2,
                        properties: { "wf:transform": { rotation: [0, -378] } },
                      },
                      {
                        id: "up1",
                        targets: [
                          [
                            "wf:class",
                            ["homek_logo-halmo"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 1, position: 0, ease: 0 },
                        tt: 2,
                        properties: {
                          "wf:transform": { rotation: [-20, -398] },
                        },
                      },
                      {
                        id: "up2",
                        targets: [
                          [
                            "wf:class",
                            ["homek_logo-ostra"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 1, position: 0, ease: 0 },
                        tt: 2,
                        properties: {
                          "wf:transform": { rotation: [-40, -418] },
                        },
                      },
                      {
                        id: "up3",
                        targets: [
                          [
                            "wf:class",
                            ["homek_logo-brisa"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 1, position: 0, ease: 0 },
                        tt: 2,
                        properties: {
                          "wf:transform": { rotation: [-60, -438] },
                        },
                      },
                      {
                        id: "up4",
                        targets: [
                          [
                            "wf:class",
                            ["homek_logo-keel"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 1, position: 0, ease: 0 },
                        tt: 2,
                        properties: {
                          "wf:transform": { rotation: [-80, -458] },
                        },
                      },
                      {
                        id: "up5",
                        targets: [
                          [
                            "wf:class",
                            ["homek_logo-arbor"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 1, position: 0, ease: 0 },
                        tt: 2,
                        properties: {
                          "wf:transform": { rotation: [-100, -478] },
                        },
                      },
                      {
                        id: "up6",
                        targets: [
                          [
                            "wf:class",
                            ["homek_logo-solenne"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 1, position: 0, ease: 0 },
                        tt: 2,
                        properties: {
                          "wf:transform": { rotation: [-120, -498] },
                        },
                      },
                      {
                        id: "up7",
                        targets: [
                          [
                            "wf:class",
                            ["homek_logo-tessa"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 1, position: 0, ease: 0 },
                        tt: 2,
                        properties: {
                          "wf:transform": { rotation: [-140, -518] },
                        },
                      },
                      {
                        id: "up8",
                        targets: [
                          [
                            "wf:class",
                            ["homek_logo-mara"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 1, position: 0, ease: 0 },
                        tt: 2,
                        properties: {
                          "wf:transform": { rotation: [-160, -538] },
                        },
                      },
                      {
                        id: "up9",
                        targets: [
                          [
                            "wf:class",
                            ["homek_logo-north"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 1, position: 0, ease: 0 },
                        tt: 2,
                        properties: {
                          "wf:transform": { rotation: [-180, -558] },
                        },
                      },
                      {
                        id: "up10",
                        targets: [
                          [
                            "wf:class",
                            ["homek_logo-ibex"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 1, position: 0, ease: 0 },
                        tt: 2,
                        properties: {
                          "wf:transform": { rotation: [-200, -578] },
                        },
                      },
                      {
                        id: "up11",
                        targets: [
                          [
                            "wf:class",
                            ["homek_logo-caldera"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 1, position: 0, ease: 0 },
                        tt: 2,
                        properties: {
                          "wf:transform": { rotation: [-220, -598] },
                        },
                      },
                      {
                        id: "up12",
                        targets: [
                          [
                            "wf:class",
                            ["homek_logo-linden"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 1, position: 0, ease: 0 },
                        tt: 2,
                        properties: {
                          "wf:transform": { rotation: [-240, -618] },
                        },
                      },
                      {
                        id: "up13",
                        targets: [
                          [
                            "wf:class",
                            ["homek_logo-ferro"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 1, position: 0, ease: 0 },
                        tt: 2,
                        properties: {
                          "wf:transform": { rotation: [-260, -638] },
                        },
                      },
                      {
                        id: "up14",
                        targets: [
                          [
                            "wf:class",
                            ["homek_logo-alto"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 1, position: 0, ease: 0 },
                        tt: 2,
                        properties: {
                          "wf:transform": { rotation: [-280, -658] },
                        },
                      },
                      {
                        id: "up15",
                        targets: [
                          [
                            "wf:class",
                            ["homek_logo-zenit"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 1, position: 0, ease: 0 },
                        tt: 2,
                        properties: {
                          "wf:transform": { rotation: [-300, -678] },
                        },
                      },
                      {
                        id: "up16",
                        targets: [
                          [
                            "wf:class",
                            ["homek_logo-oak"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 1, position: 0, ease: 0 },
                        tt: 2,
                        properties: {
                          "wf:transform": { rotation: [-320, -698] },
                        },
                      },
                      {
                        id: "up17",
                        targets: [
                          [
                            "wf:class",
                            ["homek_logo-mero"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 1, position: 0, ease: 0 },
                        tt: 2,
                        properties: {
                          "wf:transform": { rotation: [-340, -718] },
                        },
                      },
                    ],
                  },
                  {
                    id: "t-73c03b13",
                    deleted: !1,
                    actions: [
                      {
                        id: "paper",
                        targets: [
                          [
                            "wf:class",
                            ["home_axon-layer"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                          [
                            "wf:class",
                            ["home_step-number"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.09, position: 0.01, ease: 6 },
                        tt: 2,
                        properties: {
                          "wf:style": { color: ["#22201C", "#F3EEE4"] },
                        },
                      },
                      {
                        id: "numgold",
                        targets: [
                          [
                            "wf:class",
                            ["home_step-number"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.18, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:style": { color: [null, "#EDBB78"] },
                        },
                      },
                      {
                        id: "numoff",
                        targets: [
                          [
                            "wf:class",
                            ["home_step-number"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.92, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:style": { color: [null, "#F3EEE4"] },
                        },
                      },
                      {
                        id: "gold0",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7eef",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.18, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:style": { color: [null, "#EDBB78"] },
                        },
                      },
                      {
                        id: "cool0",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7eef",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.3033, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:style": { color: [null, "#F3EEE4"] },
                        },
                      },
                      {
                        id: "gold1",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7efd",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.3033, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:style": { color: [null, "#EDBB78"] },
                        },
                      },
                      {
                        id: "cool1",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7efd",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.4267, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:style": { color: [null, "#F3EEE4"] },
                        },
                      },
                      {
                        id: "gold2",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f0b",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.4267, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:style": { color: [null, "#EDBB78"] },
                        },
                      },
                      {
                        id: "cool2",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f0b",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.55, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:style": { color: [null, "#F3EEE4"] },
                        },
                      },
                      {
                        id: "gold3",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f19",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.55, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:style": { color: [null, "#EDBB78"] },
                        },
                      },
                      {
                        id: "cool3",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f19",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.6733, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:style": { color: [null, "#F3EEE4"] },
                        },
                      },
                      {
                        id: "gold4",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f25",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.6733, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:style": { color: [null, "#EDBB78"] },
                        },
                      },
                      {
                        id: "cool4",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f25",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.7967, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:style": { color: [null, "#F3EEE4"] },
                        },
                      },
                      {
                        id: "gold5",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f35",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.7967, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:style": { color: [null, "#EDBB78"] },
                        },
                      },
                      {
                        id: "cool5",
                        targets: [
                          [
                            "wf:inst",
                            [
                              "6b034c4a9157c78bef93d055",
                              "f445a75b-7c23-22be-bf60-f8020d2b7f35",
                            ],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.035, position: 0.92, ease: 0 },
                        tt: 0,
                        properties: {
                          "wf:style": { color: [null, "#F3EEE4"] },
                        },
                      },
                    ],
                  },
                  {
                    id: "t-6cab8ea0",
                    deleted: !1,
                    actions: [
                      {
                        id: "main",
                        targets: [
                          [
                            "wf:class",
                            ["home_card-main"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.62, position: 0.06, ease: 6 },
                        tt: 2,
                        properties: {
                          "wf:transform": {
                            scale: [1, 2.3],
                            rotation: [-1.5, 0],
                          },
                        },
                      },
                      {
                        id: "hold",
                        targets: [
                          [
                            "wf:class",
                            ["home_card-main"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.32, position: 0.68, ease: 0 },
                        tt: 0,
                        properties: { "wf:transform": { scale: [null, 2.3] } },
                      },
                    ],
                  },
                  {
                    id: "t-1b5b2d58",
                    deleted: !1,
                    actions: [
                      {
                        id: "main",
                        targets: [
                          [
                            "wf:class",
                            ["home_card-main"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.62, position: 0.06, ease: 6 },
                        tt: 2,
                        properties: {
                          "wf:transform": {
                            scale: [1, 1.64],
                            rotation: [-1.5, 0],
                          },
                        },
                      },
                      {
                        id: "hold",
                        targets: [
                          [
                            "wf:class",
                            ["home_card-main"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0.32, position: 0.68, ease: 0 },
                        tt: 0,
                        properties: { "wf:transform": { scale: [null, 1.64] } },
                      },
                    ],
                  },
                  {
                    id: "t-8621690a",
                    deleted: !1,
                    actions: [
                      {
                        id: "show",
                        targets: [
                          [
                            "wf:class",
                            ["homek_loader"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0, position: 0 },
                        tt: 3,
                        properties: { "wf:transform": { display: "flex" } },
                      },
                    ],
                  },
                  {
                    id: "t-8bc5eb9b",
                    deleted: !1,
                    actions: [
                      {
                        id: "bar",
                        targets: [
                          [
                            "wf:class",
                            ["homek_loader-bar"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: {
                          duration: 1.45,
                          position: 0,
                          ease: {
                            type: "customEase",
                            bezierCurve: "0.65,0,0.35,1",
                          },
                        },
                        tt: 2,
                        properties: { "wf:transform": { scaleX: [0, 1] } },
                      },
                      {
                        id: "post-l",
                        targets: [
                          [
                            "wf:class",
                            ["homek_loader-post-left"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: {
                          duration: 0.6,
                          position: 0.05,
                          ease: {
                            type: "customEase",
                            bezierCurve: "0.16,1,0.3,1",
                          },
                        },
                        tt: 2,
                        properties: { "wf:transform": { scaleY: [0, 1] } },
                      },
                      {
                        id: "post-r",
                        targets: [
                          [
                            "wf:class",
                            ["homek_loader-post-right"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: {
                          duration: 0.6,
                          position: 0.17,
                          ease: {
                            type: "customEase",
                            bezierCurve: "0.16,1,0.3,1",
                          },
                        },
                        tt: 2,
                        properties: { "wf:transform": { scaleY: [0, 1] } },
                      },
                      {
                        id: "beam",
                        targets: [
                          [
                            "wf:class",
                            ["homek_loader-beam"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: {
                          duration: 0.6,
                          position: 0.55,
                          ease: {
                            type: "customEase",
                            bezierCurve: "0.16,1,0.3,1",
                          },
                        },
                        tt: 2,
                        properties: { "wf:transform": { scaleX: [0, 1] } },
                      },
                      {
                        id: "word",
                        targets: [
                          [
                            "wf:class",
                            ["homek_loader-word"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: {
                          duration: 0.8,
                          position: 0.7,
                          ease: {
                            type: "customEase",
                            bezierCurve: "0.16,1,0.3,1",
                          },
                        },
                        tt: 2,
                        properties: { "wf:transform": { yPercent: [110, 0] } },
                      },
                      {
                        id: "dot",
                        targets: [
                          [
                            "wf:class",
                            ["homek_loader-dot"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: {
                          duration: 0.45,
                          position: 1,
                          ease: {
                            type: "customEase",
                            bezierCurve: "0.34,1.56,0.64,1",
                          },
                        },
                        tt: 2,
                        properties: { "wf:transform": { scale: [0, 1] } },
                      },
                      {
                        id: "inner-out",
                        targets: [
                          [
                            "wf:class",
                            ["homek_loader-inner"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: {
                          duration: 0.45,
                          position: 1.6,
                          ease: {
                            type: "customEase",
                            bezierCurve: "0.7,0,0.84,0",
                          },
                        },
                        tt: 0,
                        properties: {
                          "wf:transform": {
                            opacity: [null, "0%"],
                            y: [null, -24],
                          },
                        },
                      },
                      {
                        id: "lift",
                        targets: [
                          [
                            "wf:class",
                            ["homek_loader"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: {
                          duration: 0.9,
                          position: 1.75,
                          ease: {
                            type: "customEase",
                            bezierCurve: "0.76,0,0.24,1",
                          },
                        },
                        tt: 0,
                        properties: {
                          "wf:transform": { yPercent: [null, -100] },
                        },
                      },
                      {
                        id: "hide",
                        targets: [
                          [
                            "wf:class",
                            ["homek_loader"],
                            { relationship: "none", firstMatchOnly: !1 },
                          ],
                        ],
                        timing: { duration: 0, position: 2.7 },
                        tt: 3,
                        properties: { "wf:transform": { display: "none" } },
                      },
                    ],
                  },
                ],
              ),
              window.dispatchEvent(new CustomEvent("__wf_ix3_ready")),
              document.documentElement.classList.add("w-mod-ix3"));
          });
        }
        "complete" === document.readyState
          ? t()
          : document.addEventListener("readystatechange", () => {
              "complete" === document.readyState && t();
            });
      },
      4956: function (t, e, i) {
        (i(9461),
          i(7624),
          i(286),
          i(8334),
          i(2338),
          i(3695),
          i(322),
          i(1655),
          i(3973),
          i(9397));
      },
    },
    e = {};
  function i(n) {
    var o = e[n];
    if (void 0 !== o) return o.exports;
    var a = (e[n] = { exports: {} });
    return (t[n](a, a.exports, i), a.exports);
  }
  ((i.m = t),
    (i.o = (t, e) => Object.prototype.hasOwnProperty.call(t, e)),
    (() => {
      var t = [];
      i.O = (e, n, o, a) => {
        if (n) {
          a = a || 0;
          for (var r = t.length; r > 0 && t[r - 1][2] > a; r--) t[r] = t[r - 1];
          t[r] = [n, o, a];
          return;
        }
        for (var s = 1 / 0, r = 0; r < t.length; r++) {
          for (var [n, o, a] = t[r], f = !0, c = 0; c < n.length; c++)
            (!1 & a || s >= a) && Object.keys(i.O).every((t) => i.O[t](n[c]))
              ? n.splice(c--, 1)
              : ((f = !1), a < s && (s = a));
          if (f) {
            t.splice(r--, 1);
            var l = o();
            void 0 !== l && (e = l);
          }
        }
        return e;
      };
    })(),
    (i.rv = () => "1.3.9"),
    (() => {
      var t = { 543: 0 };
      i.O.j = (e) => 0 === t[e];
      var e = (e, n) => {
          var o,
            a,
            [r, s, f] = n,
            c = 0;
          if (r.some((e) => 0 !== t[e])) {
            for (o in s) i.o(s, o) && (i.m[o] = s[o]);
            if (f) var l = f(i);
          }
          for (e && e(n); c < r.length; c++)
            ((a = r[c]), i.o(t, a) && t[a] && t[a][0](), (t[a] = 0));
          return i.O(l);
        },
        n = (self.webpackChunk = self.webpackChunk || []);
      (n.forEach(e.bind(null, 0)), (n.push = e.bind(null, n.push.bind(n))));
    })(),
    (i.ruid = "bundler=rspack@1.3.9"));
  var n = i.O(void 0, ["802", "731"], function () {
    return i(4956);
  });
  n = i.O(n);
})();
