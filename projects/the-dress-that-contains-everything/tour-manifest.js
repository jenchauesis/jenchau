window.TOUR_POINTS={
  "atelier": [
    {
      "name": "Paris façade",
      "path": "tour/web/atelier/facade",
      "yaw": -90,
      "pitch": 17,
      "exterior": true,
      "id": "facade",
      "pos": [
        -2880,
        3623,
        135
      ],
      "links": [
        {
          "id": "street",
          "type": "walk"
        }
      ]
    },
    {
      "name": "Paris street",
      "path": "tour/web/atelier/street",
      "yaw": -90,
      "pitch": 7,
      "exterior": true,
      "id": "street",
      "pos": [
        -2880,
        5090,
        150
      ],
      "links": [
        {
          "id": "facade",
          "type": "walk"
        }
      ]
    }
  ],
  "origami": [
    {
      "name": "Folded gateway",
      "path": "tour/web/origami/gatewalk",
      "yaw": -90,
      "pitch": 5,
      "id": "gatewalk",
      "pos": [
        0,
        15400,
        380
      ],
      "links": [
        {
          "id": "plazaedge",
          "type": "walk"
        }
      ]
    },
    {
      "name": "Paper lantern plaza",
      "path": "tour/web/origami/plazaedge",
      "yaw": -90,
      "pitch": 5,
      "id": "plazaedge",
      "pos": [
        -700,
        17900,
        380
      ],
      "links": [
        {
          "id": "gatewalk",
          "type": "walk"
        }
      ]
    }
  ],
  "weave": [
    {
      "name": "Woven avenue",
      "path": "tour/web/weave/entrance",
      "yaw": -90,
      "pitch": 4,
      "id": "entrance",
      "pos": [
        0,
        11500,
        570
      ],
      "links": [
        {
          "id": "bazaar-central",
          "type": "walk"
        },
        {
          "id": "stairs",
          "type": "walk"
        }
      ]
    },
    {
      "name": "Market beside the palace",
      "path": "tour/web/weave/stairs",
      "yaw": 90,
      "pitch": 0,
      "id": "stairs",
      "pos": [
        -1500,
        8500,
        600
      ],
      "links": [
        {
          "id": "bazaar-central",
          "type": "walk"
        },
        {
          "id": "entrance",
          "type": "walk"
        },
        {
          "id": "east-loom",
          "type": "travel"
        }
      ]
    },
    {
      "id": "bazaar-central",
      "name": "Central bazaar",
      "pos": [
        350,
        10700,
        550
      ],
      "yaw": -90,
      "pitch": 3,
      "path": "tour/web/weave/bazaar-central",
      "links": [
        {
          "id": "entrance",
          "type": "walk"
        },
        {
          "id": "stairs",
          "type": "walk"
        },
        {
          "id": "loom-corner",
          "type": "walk"
        }
      ]
    },
    {
      "id": "loom-corner",
      "name": "Weavers at the loom",
      "pos": [
        -4450,
        9660,
        550
      ],
      "yaw": 180,
      "pitch": 3,
      "path": "tour/web/weave/loom-corner",
      "links": [
        {
          "id": "bazaar-central",
          "type": "walk"
        },
        {
          "id": "workshop-door",
          "type": "walk"
        },
        {
          "id": "west-weaver",
          "type": "travel"
        }
      ]
    },
    {
      "id": "workshop-door",
      "name": "Textile workshop entrance",
      "pos": [
        -4600,
        10080,
        600
      ],
      "yaw": 90,
      "pitch": 3,
      "path": "tour/web/weave/workshop-door",
      "links": [
        {
          "id": "loom-corner",
          "type": "walk"
        },
        {
          "id": "workshop-room",
          "type": "walk"
        }
      ]
    },
    {
      "id": "workshop-room",
      "name": "Textile storage room",
      "pos": [
        -4700,
        10920,
        600
      ],
      "yaw": 90,
      "pitch": 0,
      "interior": true,
      "path": "tour/web/weave/workshop-room",
      "links": [
        {
          "id": "workshop-door",
          "type": "walk"
        }
      ]
    },
    {
      "id": "west-weaver",
      "name": "Western weaver courtyard",
      "pos": [
        -11450,
        4030,
        1120
      ],
      "yaw": 180,
      "pitch": 3,
      "path": "tour/web/weave/west-weaver",
      "links": [
        {
          "id": "west-room",
          "type": "walk"
        },
        {
          "id": "loom-corner",
          "type": "travel"
        }
      ]
    },
    {
      "id": "west-room",
      "name": "Western workshop room",
      "pos": [
        -12220,
        1450,
        1190
      ],
      "yaw": 90,
      "pitch": 0,
      "interior": true,
      "path": "tour/web/weave/west-room",
      "links": [
        {
          "id": "west-weaver",
          "type": "walk"
        }
      ]
    },
    {
      "id": "east-loom",
      "name": "Eastern weaving courtyard",
      "pos": [
        8800,
        5970,
        585
      ],
      "yaw": 20,
      "pitch": 3,
      "path": "tour/web/weave/east-loom",
      "links": [
        {
          "id": "stairs",
          "type": "travel"
        },
        {
          "id": "east-room",
          "type": "walk"
        }
      ]
    },
    {
      "id": "east-room",
      "name": "Eastern textile room",
      "pos": [
        12100,
        6450,
        700
      ],
      "yaw": 0,
      "pitch": 0,
      "interior": true,
      "path": "tour/web/weave/east-room",
      "links": [
        {
          "id": "east-loom",
          "type": "walk"
        }
      ]
    }
  ],
  "porcelain": [
    {
      "name": "Imperial courtyard",
      "path": "tour/web/porcelain/courtyard2",
      "yaw": -90,
      "pitch": 2,
      "id": "courtyard2",
      "pos": [
        0,
        5400,
        650
      ],
      "links": [
        {
          "id": "palace",
          "type": "walk"
        },
        {
          "id": "merchant",
          "type": "travel"
        }
      ]
    },
    {
      "name": "Dragon staircase",
      "path": "tour/web/porcelain/palace",
      "yaw": -90,
      "pitch": 10,
      "id": "palace",
      "pos": [
        0,
        1200,
        500
      ],
      "links": [
        {
          "id": "courtyard2",
          "type": "walk"
        }
      ]
    },
    {
      "name": "Painted merchant lane",
      "path": "tour/web/porcelain/merchant",
      "yaw": 0,
      "pitch": 0,
      "id": "merchant",
      "pos": [
        -10400,
        6600,
        480
      ],
      "links": [
        {
          "id": "courtyard2",
          "type": "travel"
        }
      ]
    }
  ]
};
