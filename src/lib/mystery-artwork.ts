import type { ImageMetadata } from 'astro';

export interface ArtworkCommentarySource {
  title: string;
  author?: string;
  publication: string;
  url: string;
}

export interface ArtworkCommentary {
  quote: string;
  notes: string[];
  source: ArtworkCommentarySource;
}

export interface MysteryArtworkMeta {
  title: string;
  artist: string;
  year: string;
  alt: string;
  commentary: ArtworkCommentary;
}

export interface MysteryArtwork extends MysteryArtworkMeta {
  src: string;
  width: number;
  height: number;
}

const artworkFiles = import.meta.glob('../assets/artwork/*.webp', {
  eager: true,
  import: 'default',
}) as Record<string, ImageMetadata>;

export const mysteryArtworkMeta: Record<string, MysteryArtworkMeta> = {
  annunciation: {
    title: 'The Annunciation',
    artist: 'Fra Angelico',
    year: 'c. 1438–1445',
    alt: 'Fresco by Fra Angelico showing the angel Gabriel bowing with crossed arms before the Virgin Mary under a Renaissance loggia',
    commentary: {
      quote:
        'In Fra Angelico’s painting, there is no drama – no heavenly fanfare. Just two figures bowed toward one another, each accepting their role in the mystery of salvation.',
      notes: [
        'Gabriel folds his arms across his chest and bows reverently before a young woman; Mary mirrors his exact posture with her arms crossed over her womb.',
        'Painted at the top of the stairs in the Convent of San Marco in Florence, the scene’s simplicity was made for the daily contemplation of the Dominican friars.',
        'Mary’s quiet openness models the humility of her fiat — trusting God without grand gestures.',
      ],
      source: {
        title: 'Reflecting on Fra Angelico’s Annunciation: A Moment of True Humility',
        author: 'Whitney Hetzel',
        publication: 'Good Catholic',
        url: 'https://www.goodcatholic.com/reflecting-on-fra-angelicos-annunciation-a-moment-of-true-humility/',
      },
    },
  },
  visitation: {
    title: 'The Visitation',
    artist: 'Mariotto Albertinelli',
    year: '1503',
    alt: 'Painting by Mariotto Albertinelli showing Mary and her cousin Elizabeth embracing beneath a stone arch',
    commentary: {
      quote:
        'Mary’s eyes are nearly closed and seem fixated on the Lord in prayer even as she glances at Elizabeth. Her cousin looks intently into her face with deep affection and reverence.',
      notes: [
        'Mary wears a blue outer robe over red, symbolizing her human motherhood, while Elizabeth wears gold, recalling her descent from Aaron.',
        'Albertinelli frames the meeting under a classical stone arcade so it reads like a shrine — another sign of the divine presence.',
        'Their meeting hands and close embrace capture both Elizabeth’s honor for the mother of her Lord and Mary’s testimony to God’s greatness.',
      ],
      source: {
        title: 'Reflecting on the Visitation through Art',
        author: 'Jared Staudt',
        publication: 'Building Catholic Culture',
        url: 'https://buildingcatholicculture.com/reflecting-on-the-visitation-through-art/',
      },
    },
  },
  nativity: {
    title: 'Adoration of the Shepherds',
    artist: 'Gerard van Honthorst',
    year: '1622',
    alt: 'Painting by Gerard van Honthorst showing Mary, Joseph, and shepherds gathered in wonder around the infant Jesus, whose glow illuminates their faces',
    commentary: {
      quote:
        'The child seems to be the source of the light. That is in accordance with John\'s statement about Christ being "the true Light" (John 1:9) and Jesus\' claim "I am the light of the world" (John 8:12 and John 9:5).',
      notes: [
        'Using Caravaggio-style chiaroscuro, Honthorst leaves the surroundings dark so the viewer’s eye goes straight to the glowing infant.',
        'The light from the Christ Child illuminates the faces of Mary, Joseph, and the shepherds gathered close around the manger.',
        'Two balanced triangles — the three shepherds on the left, and Mary, Joseph, and the ox on the right — give the night scene quiet harmony.',
      ],
      source: {
        title: 'Gerard van Honthorst: Adoration of the Shepherds (1622)',
        publication: 'Art and the Bible',
        url: 'https://www.artbible.info/art/large/656.html',
      },
    },
  },
  presentation: {
    title: 'The Presentation in the Temple',
    artist: 'Fra Bartolomeo',
    year: '1516',
    alt: 'Painting by Fra Bartolomeo showing Simeon holding the infant Jesus at the temple altar with Mary, Joseph, and Anna looking on',
    commentary: {
      quote:
        'The painter placed the Child in front of the altar, above the steps, where the priest stands at Mass. The novices who prayed there could make the connection.',
      notes: [
        'The infant Jesus raises his right hand in a gesture of blessing while the aged Simeon cradles him in red robes and lowers his eyes in awe.',
        'Mary does not hold her Son back — her hand merely supports his foot, a quiet gesture of offering.',
        'Fra Bartolomeo painted this for the novices’ chapel at San Marco and inscribed on the lowest step: “Pray for the painter, once a novice of this chapel.”',
      ],
      source: {
        title: 'Fra Bartolomeo’s Presentation in the Temple (1516), Vienna',
        publication: 'Caeli Porta',
        url: 'https://caeliporta.com/en/artworks/presentation-in-the-temple-fra-bartolomeo',
      },
    },
  },
  finding_in_the_temple: {
    title: 'Christ in the Temple',
    artist: 'Heinrich Hofmann',
    year: '1881',
    alt: 'Painting by Heinrich Hofmann showing the twelve-year-old Jesus standing in white robes speaking with the elders and teachers of the temple',
    commentary: {
      quote:
        'Even Hofmann’s harshest critic judged this painting, “the most pleasing among the many representations of the subject.”',
      notes: [
        'The painting depicts Luke 2:41–51, when Mary and Joseph find the twelve-year-old Jesus among the teachers in the Jerusalem Temple.',
        'Its enduring popularity made it one of the most widely reproduced images of the youth of Christ.',
      ],
      source: {
        title: 'Jesus in the Temple by Heinrich Hofmann',
        publication: 'Bible.Gallery',
        url: 'https://www.bible.gallery/art/heinrich-hofmann/jesus-in-the-temple/829',
      },
    },
  },
  agony_in_the_garden: {
    title: 'The Agony in the Garden',
    artist: 'Giovanni Bellini',
    year: 'c. 1465',
    alt: 'Painting by Giovanni Bellini showing Jesus kneeling in prayer on a rocky hillside at dawn while an angel appears with a chalice and three disciples sleep below',
    commentary: {
      quote:
        'Jesus is watching and waiting. Evil is awake and coming. The Apostles, about to be put to the test, are napping.',
      notes: [
        'The key figures sit on an X-shaped cross centered on Jesus: one line runs from the three sleeping Apostles through Christ to the angel; the other runs from Jerusalem through the rock where he kneels.',
        'Though the Gospels place the arrest at night, Bellini paints a dawn sky — perhaps pointing to Christ as the Light of the World and the new day dawning in salvation history.',
        'The contrast between Jesus awake in prayer and Peter, James, and John asleep echoes the Lord’s call to “watch and pray” against temptation.',
      ],
      source: {
        title: 'Advent is a Time of Watching and Waiting',
        author: 'John M. Grondelski',
        publication: 'National Catholic Register',
        url: 'https://www.ncregister.com/blog/watching-and-waiting',
      },
    },
  },
  scourging_at_the_pillar: {
    title: 'The Flagellation of Christ',
    artist: 'Caravaggio',
    year: '1607',
    alt: 'Painting by Caravaggio showing Christ bound to a stone column in dramatic chiaroscuro light surrounded by his tormentors',
    commentary: {
      quote:
        'He is haloed; and the light, striking only Him fully, makes Him radiant, but He is suffering like any other man.',
      notes: [
        'Caravaggio strips away spectators and architectural clutter, leaving only the central column, a dim dungeon, and the men closing in on Christ.',
        'Rather than idealized grace, the heavy, brutal muscularity of the figures emphasizes the real violence and physical cost of the scourging.',
        'Christ’s bowed head and twisted posture show involuntary human pain beneath a quiet halo of light.',
      ],
      source: {
        title: 'The Flagellation of Christ, 1607 by Caravaggio',
        publication: 'Caravaggio.org',
        url: 'https://www.caravaggio.org/the-flagellation-of-christ.jsp',
      },
    },
  },
  crowning_with_thorns: {
    title: 'The Crowning with Thorns',
    artist: 'Titian',
    year: 'c. 1542',
    alt: 'Painting by Titian showing Roman soldiers pressing a crown of thorns onto the head of Christ seated on stone steps',
    commentary: {
      quote:
        "Using sticks men place the crown of thorns on Jesus' head. They then turn it till he bleeds. They also put a reed in his hands. The statue of emperor Tiberius suggests that it all happened with Roman approval.",
      notes: [
        'The crossed staves pressing down on the crown make the physical cruelty of Mark 15:17 impossible to look away from.',
        'The bust of Emperor Tiberius above the doorway ties the mockery directly to Roman imperial authority.',
        'Christ’s tilted head and half-open mouth recall the classical sculpture of Laocoön, lending his suffering tragic dignity.',
      ],
      source: {
        title: 'Titian: The Crowning with Thorns (1545)',
        publication: 'Art and the Bible',
        url: 'https://www.artbible.info/art/large/278.html',
      },
    },
  },
  carrying_of_the_cross: {
    title: 'Christ Carrying the Cross',
    artist: 'El Greco',
    year: 'c. 1580',
    alt: 'Painting by El Greco showing a close-up of Christ crowned with thorns, embracing the wooden cross with tearful eyes lifted toward heaven',
    commentary: {
      quote:
        'El Greco’s Jesus grasps his cross. He looks forward, eyes heavenward. He knows what’s coming, but he goes forward with trust in his Father. Behind him, right on his back, a storm gathers.',
      notes: [
        'Unlike typical Spanish Passion scenes crowded with soldiers and graphic bloodshed, El Greco isolates a single figure: Jesus and his cross.',
        'Crown of thorns and drops of blood mark his suffering, yet his calm grasp invites reflection on taking up our own cross with trust.',
        'Fixing his gaze upward amidst the gathering storm mirrors the disciple’s call to move forward soberly and serenely in God’s hands.',
      ],
      source: {
        title: '23rd Sunday in Ordinary Time – Carrying Your Cross',
        author: 'John M. Grondelski',
        publication: 'National Catholic Register',
        url: 'https://www.ncregister.com/blog/23rd-sunday-year-c-carrying-your-cross',
      },
    },
  },
  crucifixion_and_death: {
    title: 'Christ Crucified',
    artist: 'Diego Velázquez',
    year: '1632',
    alt: 'Painting by Diego Velázquez showing Christ crucified against a quiet dark background, head bowed in peace',
    commentary: {
      quote:
        'Here there is no landscape, no other people, no action or expression of emotion, just empty space, blackness, and a Christ, up close and already dead.',
      notes: [
        'Rather than Caravaggio’s harsh theatrical shadows, Velázquez lights Christ’s body with an even, quiet luminescence against total darkness.',
        'He avoids sensational horror: only slender trickles of blood flow from the hands, feet, and side.',
        'Podles links the painting’s stark stillness to the contemplative mysticism of St. John of the Cross and The Dark Night of the Soul.',
      ],
      source: {
        title: 'Diego Velasquez’s Christ Crucified',
        author: 'Mary Elizabeth Podles',
        publication: 'Touchstone',
        url: 'https://www.touchstonemag.com/archives/article.php?id=35-03-062-c',
      },
    },
  },
  resurrection: {
    title: 'The Resurrection of Christ',
    artist: 'Piero della Francesca',
    year: 'c. 1463',
    alt: 'Fresco by Piero della Francesca showing the risen Christ stepping from the tomb holding a victory banner while four guards sleep below',
    commentary: {
      quote:
        'The color of the Lord’s garment, no longer the scarlet blood-red of His martyrdom, is a beautiful rose: the liturgical color for joy. The wound in His side is still open. His blood is still flowing in eternity for our salvation.',
      notes: [
        'On the left behind Christ, the trees are barren and winter-bare; on the right, nature blooms — symbolizing creation before and after the Resurrection.',
        'Four guards sleep slumped against the sarcophagus, blinded or unawakened to the presence of God; tradition identifies the soldier in brown as a self-portrait of Piero.',
        'Christ’s direct, penetrating gaze and muscular stance present him as Victor Rex, physically risen with sovereign power over death.',
      ],
      source: {
        title: 'The Lord Is Risen: Contemplating the Resurrection',
        author: 'Madeleine Stebbins',
        publication: 'St. Paul Center',
        url: 'https://stpaulcenter.com/posts/the-lord-is-risen-contemplating-the-resurrection',
      },
    },
  },
  ascension: {
    title: 'The Ascension of Christ',
    artist: 'Pietro Perugino',
    year: '1496–1500',
    alt: 'Painting by Pietro Perugino showing Christ ascending in a golden aureole surrounded by angels above Mary and the apostles',
    commentary: {
      quote:
        'This just goes to confirm the suggestion that this painting is not a simple ‘narrative’, but a theological statement about the implications of the Ascension, in which the presence of the apostles, with the addition of Mary and Paul, is vital. It basically represents Jesus saying ‘now over to you’.',
      notes: [
        'The Virgin Mary stands at the exact center on earth, framed by a curved Umbrian horizon, with St. Peter (holding the key) and St. Paul (holding the sword) beside her.',
        'St. Paul and St. Matthias appear alongside the Eleven even though historically they joined later — turning the scene into an image of the beginning of the Church.',
        'Christ’s right hand blesses while his left points upward inside a green-tinged double rainbow mandorla, echoing Revelation 4:3.',
      ],
      source: {
        title: 'Day 64 – Ascension',
        author: 'Richard Stemp',
        publication: 'dr richard stemp',
        url: 'https://drrichardstemp.com/2020/05/21/day-64-ascension/',
      },
    },
  },
  descent_of_the_holy_spirit: {
    title: 'Pentecost',
    artist: 'El Greco',
    year: 'c. 1600',
    alt: 'Painting by El Greco showing the dove of the Holy Spirit descending in radiant light with tongues of flame above Mary and the apostles',
    commentary: {
      quote:
        'Rather than beams of light, it is the brushstrokes themselves which link the dove to the apostles, painted freely and thinly, with the rich, red-brown ground showing through, adding to the flickering of the tongues of flame.',
      notes: [
        'The Virgin Mary sits centered among the apostles (with Mary Magdalene to her right), anchoring the upward movement of the tall canvas.',
        'El Greco repeats yellow from St. Peter’s cloak at the bottom up to the glowing aura around the dove of the Holy Spirit, tying earth and heaven together.',
        'Each raised hand flickers like another flame in the wind, expressing the spiritual fervor of the Church receiving the Spirit.',
      ],
      source: {
        title: 'Day 75 – Pentecost II',
        author: 'Richard Stemp',
        publication: 'dr richard stemp',
        url: 'https://drrichardstemp.com/2020/06/01/day-75-pentecost-ii/',
      },
    },
  },
  assumption_of_mary: {
    title: 'Assumption of the Virgin',
    artist: 'Titian',
    year: '1516–1518',
    alt: 'Painting by Titian showing the Virgin Mary borne aloft on clouds by angels toward God the Father in golden light as the apostles gaze upward',
    commentary: {
      quote:
        'This Assunta attracts everything in her movement to the Eternal Father, who is preparing to welcome her with open arms.',
      notes: [
        'Mary stands on billowing clouds in a red dress and blue mantle, drawing both the eye and the whole action of the painting upward.',
        'Near God the Father, one angel carries a green crown (symbol of earth) and another a gold crown (symbol of heaven): Mary, Queen of Heaven and Earth.',
        'Below, the startled apostles — including St. Peter kneeling and St. Thomas pointing upward — bridge our earthly awe with heavenly glory.',
      ],
      source: {
        title: 'The Glorious Queen of the Heaven and Earth: The Assumption of the Virgin by Titian',
        author: 'Georges Morin',
        publication: 'Franciscan Friars of Canada',
        url: 'https://www.franciscanfriars.ca/blog/georges-morin/the-glorious-queen-of-the-heaven-and-earth-the-assumption-of-the-virgin-by-titian/',
      },
    },
  },
  coronation_of_mary: {
    title: 'Coronation of the Virgin',
    artist: 'Diego Velázquez',
    year: 'c. 1644',
    alt: 'Painting by Diego Velázquez showing God the Father, Christ, and the dove of the Holy Spirit placing a crown of roses upon the Virgin Mary',
    commentary: {
      quote:
        "Colors matter in Catholic art. The robes of Christ and God the Father are royal purple, while their lighter-colored, nearly red mantles highlight Christ's suffering for our redemption.",
      notes: [
        'The three Persons of the Holy Trinity form a triangle around Mary, placing her at the center of the heavenly coronation.',
        'Mary’s inner garment echoes the royal colors of the Father and Son, while her deep blue mantle signifies her purity and immaculately conceived human nature.',
        'Christ holds a scepter as King and Judge, while Mary’s serene, humble expression shows her quiet acceptance of the divine will.',
      ],
      source: {
        title: "Diego Velázquez's Coronation of the Virgin",
        publication: 'The Catholic Company',
        url: 'https://www.catholiccompany.com/pages/art-commentary/diego-velazquezs-coronation-of-the-virgin',
      },
    },
  },
  baptism_in_the_jordan: {
    title: 'The Baptism of Christ',
    artist: 'Verrocchio & Leonardo da Vinci',
    year: 'c. 1475',
    alt: 'Painting by Verrocchio and Leonardo da Vinci showing John the Baptist pouring water over Jesus in the Jordan River as the dove descends and two angels kneel nearby',
    commentary: {
      quote:
        'St John the Baptist is holding a slender cross and a scroll inscribed with the announcement of the Saviour’s advent: ECCE AGNUS DEI [QUI TOLLIT PECCATA MUNDI] ("Behold the Lamb of God who takes away the sin of the world." Gospel according to John 1, 29).',
      notes: [
        'John pours water from a bowl over Christ’s head in the Jordan while holding a slender cross that points ahead to the Passion.',
        'Above, the hands of God the Father and the descending dove of the Holy Spirit mark the Trinitarian revelation of the Son.',
        'On the left, Leonardo’s kneeling angel holds Christ’s garments, turning naturally in soft blue drapery to look toward the mystery.',
      ],
      source: {
        title: 'The Baptism of Christ by Verrocchio and Leonardo',
        author: 'Daniela Parenti',
        publication: 'Uffizi Galleries',
        url: 'https://www.uffizi.it/en/artworks/verrocchio-leonardo-baptism-of-christ',
      },
    },
  },
  wedding_at_cana: {
    title: 'The Marriage at Cana',
    artist: 'Gerard David',
    year: 'c. 1500',
    alt: 'Painting by Gerard David showing Jesus blessing the stone water jars at the wedding banquet while Mary and the guests look on',
    commentary: {
      quote:
        'The Louvre points out details in the banquet that allude to the Paschal sacrifice and to the Eucharist: the meat being carved, the cup being held out.',
      notes: [
        'At the center of the table, Mary — veiled in white with hands joined and head bowed — sits quietly beside Christ, who raises his hand in blessing.',
        'Servants in the foreground bring ewers and large earthenware jars, anchoring the miracle in ordinary vessels of water turned to wine.',
        'The Catechism (§ 1335) reads the sign of Cana in the same way: announcing Jesus’ Hour and the new wine that becomes his Blood.',
      ],
      source: {
        title: 'The Marriage at Cana by Gerard David at the Musée du Louvre',
        publication: 'Caeli Porta',
        url: 'https://caeliporta.com/en/artworks/marriage-at-cana-gerard-david',
      },
    },
  },
  proclamation_of_the_kingdom: {
    title: 'The Sermon on the Mount',
    artist: 'Carl Bloch',
    year: '1877',
    alt: 'Painting by Carl Bloch showing Jesus seated on a hillside teaching a gathered crowd with his hand raised toward heaven',
    commentary: {
      quote:
        'Jesus is dressed in red. This bold color can symbolize passion, love, and fire. In Bloch’s work, it could be significant of all of these, and it probably indicates the via crucis, the road to His sacrificial death, that began as soon as He began teaching and performing miracles.',
      notes: [
        'Christ’s raised right hand points heavenward, showing that every teaching of the Kingdom directs us back to the Heavenly Father.',
        'Around him sit listeners of every station — a wealthy man, a poor shepherd who has laid aside his tools, a skeptical elder, and a downcast woman carrying household goods.',
        'An orange butterfly resting on the grieving woman’s white veil symbolizes the transformation offered to those who hear and live Christ’s words.',
      ],
      source: {
        title: 'The Art of the Luminous Mysteries: The Sermon on the Mount',
        author: 'Derek Rotty',
        publication: 'Catholic Exchange',
        url: 'https://catholicexchange.com/the-art-of-the-luminous-mysteries-the-sermon-on-the-mount/',
      },
    },
  },
  transfiguration: {
    title: 'The Transfiguration',
    artist: 'Raphael',
    year: '1516–1520',
    alt: 'Painting by Raphael showing Christ radiant in white robes hovering above Mount Tabor flanked by Moses and Elijah as Peter, James, and John shield their eyes',
    commentary: {
      quote:
        'This image reminds viewers that mystical experiences and ongoing works of faith and mercy were not separated in Jesus’ ministry, and they cannot be separated in our lives.',
      notes: [
        'Above, Christ forms the apex of a triangle with Moses and Elijah — the summation of the Law and the Prophets — bathed in a bright cloud recalling the Exodus.',
        'The three prostrate Apostles wear the colors of the theological virtues: Peter in blue (faith), James in green (hope), and John in red (charity).',
        'Below, the remaining Apostles struggle in confusion to heal a possessed boy, uniting Mount Tabor’s glory directly with the needs of the suffering world.',
      ],
      source: {
        title: 'The Art of the Luminous Mysteries: The Transfiguration',
        author: 'Derek Rotty',
        publication: 'Catholic Exchange',
        url: 'https://catholicexchange.com/the-art-of-the-luminous-mysteries-the-transfiguration/',
      },
    },
  },
  institution_of_the_eucharist: {
    title: 'The Last Supper',
    artist: 'Juan de Juanes',
    year: 'c. 1562',
    alt: 'Painting by Juan de Juanes showing Jesus seated at the center of the table with the apostles, holding up the consecrated Host above the chalice',
    commentary: {
      quote:
        'Accordingly, the painting of the Last Supper is more than decorative motif or tool of instruction; it is a genuine manifestation of the very core of Christian belief and prayer – the Eucharist.',
      notes: [
        'Centered at the table, Christ holds the consecrated Host in his right hand above the chalice of wine, focusing the meal directly on the Eucharist.',
        'The other Apostles are named faintly inside their halos; Judas alone has no halo, sits in yellow with his back to us, and grips a small bag of coins.',
        'A wash-pan in the foreground recalls Jesus washing the disciples’ feet in John 13, uniting Eucharistic self-gift with humble service.',
      ],
      source: {
        title: 'La Última Cena (The Last Supper)',
        publication: 'Schoenstatt Scotland',
        url: 'https://www.schoenstatt.co.uk/la-ultima-cena-last-supper/',
      },
    },
  },
};

export function getMysteryArtwork(slug: string): MysteryArtwork {
  const meta = mysteryArtworkMeta[slug];
  if (!meta) {
    throw new Error(`Missing artwork metadata for mystery "${slug}"`);
  }

  const asset = artworkFiles[`../assets/artwork/${slug}.webp`];
  if (!asset) {
    throw new Error(`Missing artwork image for mystery "${slug}"`);
  }

  return {
    ...meta,
    src: asset.src,
    width: asset.width,
    height: asset.height,
  };
}
