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
        },
        {
          "id": "sidewalk",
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
        },
        {
          "id": "street-cross",
          "type": "walk"
        }
      ]
    },
    {
      "id": "street-cross",
      "name": "Couture district crossing",
      "pos": [
        -2880,
        6500,
        145
      ],
      "yaw": -90,
      "pitch": 4,
      "exterior": true,
      "path": "tour/web/atelier/street-cross",
      "links": [
        {
          "id": "street",
          "type": "walk"
        }
      ]
    },
    {
      "id": "sidewalk",
      "name": "Boutique corner",
      "pos": [
        -4000,
        2850,
        145
      ],
      "yaw": -55,
      "pitch": 9,
      "exterior": true,
      "path": "tour/web/atelier/sidewalk",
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
        },
        {
          "id": "paper-gate",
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
    },
    {
      "id": "paper-gate",
      "name": "Paper gate approach",
      "pos": [
        0,
        14250,
        320
      ],
      "yaw": -90,
      "pitch": 3,
      "path": "tour/web/origami/paper-gate",
      "links": [
        {
          "id": "gatewalk",
          "type": "walk"
        },
        {
          "id": "lower-avenue",
          "type": "walk"
        }
      ]
    },
    {
      "id": "lower-avenue",
      "name": "Lower paper street",
      "pos": [
        0,
        11700,
        320
      ],
      "yaw": -90,
      "pitch": 3,
      "path": "tour/web/origami/lower-avenue",
      "links": [
        {
          "id": "paper-gate",
          "type": "walk"
        },
        {
          "id": "west-paper-lane",
          "type": "walk"
        },
        {
          "id": "east-paper-lane",
          "type": "walk"
        }
      ]
    },
    {
      "id": "west-paper-lane",
      "name": "Western paper street",
      "pos": [
        -6500,
        12000,
        250
      ],
      "yaw": 180,
      "pitch": 3,
      "path": "tour/web/origami/west-paper-lane",
      "links": [
        {
          "id": "lower-avenue",
          "type": "walk"
        }
      ]
    },
    {
      "id": "east-paper-lane",
      "name": "Eastern paper street",
      "pos": [
        6600,
        12000,
        250
      ],
      "yaw": 0,
      "pitch": 3,
      "path": "tour/web/origami/east-paper-lane",
      "links": [
        {
          "id": "lower-avenue",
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
        },
        {
          "id": "weaving-workshop-center",
          "type": "walk"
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
        },
        {
          "id": "river-close",
          "type": "travel"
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
        },
        {
          "id": "weaving-workshop-center",
          "type": "walk"
        },
        {
          "id": "sewing-interior-a",
          "type": "walk"
        }
      ]
    },
    {
      "id": "workshop-door",
      "name": "Textile quarter lane",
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
          "id": "sewing-interior-a",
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
          "id": "loom-corner",
          "type": "travel"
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
          "id": "riverbank",
          "type": "walk"
        }
      ]
    },
    {
      "id": "weaving-workshop-center",
      "name": "Weaving Workshop",
      "pos": [
        -3880,
        6500,
        850
      ],
      "yaw": 170,
      "pitch": -5,
      "interior": true,
      "path": "tour/web/weave/weaving-workshop-center",
      "links": [
        {
          "id": "stairs",
          "type": "walk"
        },
        {
          "id": "loom-corner",
          "type": "walk"
        }
      ],
      "preferredArrival": true
    },
    {
      "id": "sewing-interior-a",
      "name": "Sewing Workshop",
      "pos": [
        -6820,
        10430,
        600
      ],
      "yaw": 165,
      "pitch": -7,
      "interior": true,
      "path": "tour/web/weave/sewing-interior-a",
      "links": [
        {
          "id": "loom-corner",
          "type": "walk"
        },
        {
          "id": "workshop-door",
          "type": "walk"
        }
      ],
      "preferredArrival": true
    },
    {
      "id": "riverbank",
      "name": "Woven riverbank",
      "pos": [
        9300,
        9300,
        1000
      ],
      "yaw": -120,
      "pitch": -3,
      "path": "tour/web/weave/riverbank",
      "links": [
        {
          "id": "east-loom",
          "type": "walk"
        },
        {
          "id": "river-close",
          "type": "walk"
        }
      ],
      "preferredArrival": true
    },
    {
      "id": "river-close",
      "name": "Woven river overlook",
      "pos": [
        7900,
        9900,
        900
      ],
      "yaw": -120,
      "pitch": -10,
      "path": "tour/web/weave/river-close",
      "links": [
        {
          "id": "riverbank",
          "type": "walk"
        },
        {
          "id": "bazaar-central",
          "type": "travel"
        }
      ],
      "preferredArrival": true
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
          "id": "west-court",
          "type": "walk"
        },
        {
          "id": "east-court",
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
        },
        {
          "id": "garden-house",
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
          "id": "merchant-approach",
          "type": "walk"
        },
        {
          "id": "courtyard2",
          "type": "travel"
        }
      ]
    },
    {
      "id": "west-court",
      "name": "West courtyard",
      "pos": [
        -3000,
        5400,
        485
      ],
      "yaw": -90,
      "pitch": 3,
      "path": "tour/web/porcelain/west-court",
      "links": [
        {
          "id": "courtyard2",
          "type": "walk"
        },
        {
          "id": "merchant-approach",
          "type": "walk"
        }
      ]
    },
    {
      "id": "merchant-approach",
      "name": "Merchant quarter approach",
      "pos": [
        -6200,
        6600,
        485
      ],
      "yaw": 180,
      "pitch": 3,
      "path": "tour/web/porcelain/merchant-approach",
      "links": [
        {
          "id": "west-court",
          "type": "walk"
        },
        {
          "id": "merchant",
          "type": "walk"
        }
      ]
    },
    {
      "id": "garden-house",
      "name": "Garden house veranda",
      "pos": [
        -3150,
        1200,
        485
      ],
      "yaw": 180,
      "pitch": 0,
      "interior": false,
      "path": "tour/web/porcelain/garden-house",
      "links": [
        {
          "id": "palace",
          "type": "walk"
        }
      ]
    },
    {
      "id": "east-court",
      "name": "East courtyard",
      "pos": [
        3200,
        5400,
        485
      ],
      "yaw": -90,
      "pitch": 3,
      "path": "tour/web/porcelain/east-court",
      "links": [
        {
          "id": "courtyard2",
          "type": "walk"
        },
        {
          "id": "tower",
          "type": "travel"
        },
        {
          "id": "lotus",
          "type": "travel"
        }
      ]
    },
    {
      "id": "tower",
      "name": "Traditional ancestral shrine",
      "pos": [
        9800,
        1250,
        500
      ],
      "yaw": 180,
      "pitch": 0,
      "interior": true,
      "path": "tour/web/porcelain/tower",
      "links": [
        {
          "id": "east-court",
          "type": "travel"
        }
      ]
    },
    {
      "id": "lotus",
      "name": "Lotus garden",
      "pos": [
        9800,
        -2600,
        505
      ],
      "yaw": 90,
      "pitch": 3,
      "path": "tour/web/porcelain/lotus",
      "links": [
        {
          "id": "east-court",
          "type": "travel"
        }
      ]
    }
  ]
};
