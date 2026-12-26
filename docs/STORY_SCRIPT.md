# Dragon Drop Adventure: Story Script (draft 1)

> **The game is built.** The exact wording now lives in `src/assets/`, shortened to fit the large type. Differences from this draft: the ending is walked through room by room, and the player puts PEPPER back on the sign.

Target length: about 15 minutes. 7 locations, 5 words, 1 dragon.

**Contains the full solution and the twist.**

---

## 1. Premise

A young travelling merchant reaches a small village at dusk and finds that nobody can haggle, because half their words are missing. A dragon has been taking them. By morning it has taken one of the merchant's too.

The dragon carries the words in its mouth, so it drops one whenever it opens it: a sneeze, a yawn, a laugh, a gasp. The merchant catches each word and puts it back where it belongs.

**The twist.** The dragon was the village's guardian. People grew afraid of it, stopped saying its name, and forgot it. The dragon has been taking words because it is looking for its own.

**The player's arc.** Arrives to sell something. Leaves having given something back.

### Tone

Dry, warm, a little melancholy. The narrator is fond of the merchant and slightly unimpressed by them. Jokes come from the situation, never at the villagers' expense.

---

## 2. Rules of the world

1. **A stolen word leaves a gap**, written `____`. Things without their word lose the quality itself: without WARM, there is no warmth.
2. **A caught word wants to go home first.** Until it has been returned to its home, it does nothing anywhere else.
3. **Once home, a word stays with you.** The village has it back, and you can drop it on other things as an ability.
4. **Words never run out.** Ordinary items are only used up when they succeed, so the player can't get stuck.
5. **Villagers never lie about the dragon.** They physically cannot say its name, or what it was to them. Their gap looks like every other gap.

| Word | Dragon is at | Drops it by | Home | Ability afterwards |
| --- | --- | --- | --- | --- |
| **WARM** | Alley (pub roof) | Sneezing | Hearth, in the pub | Thaw |
| **GOLDEN** | Square (fountain) | Yawning | Lamps, in the square | Light up the dark |
| **LOUD** | Bell tower | Laughing | Bell, in the tower | Make quiet things heard |
| **OPEN** | Bridge | Gasping | Shutters, in the square | Open what is shut |
| **GLOW** | Lair | n/a, you build it | The dragon | Ends the game |

---

## 3. Map

```
 [Alley] ── [Pub] ── [Square] ── [Bridge] ── [Lair]
    └─(snowdrift)───────┘ │
                        [Lane] ── [Bell Tower]
```

| Route | Blocked by | Opened by |
| --- | --- | --- |
| Alley → Pub | nothing | n/a |
| Pub → Square | door frozen shut | WARM on the hearth |
| Alley → Square | snowdrift | WARM on the snowdrift (optional shortcut) |
| Square → Lane, Bridge | nothing | n/a |
| Lane → Bell Tower | darkness | GOLDEN on the darkness |
| Bridge → Lair | shut gate | OPEN on the gate |

---

## 4. Walkthrough

1. **Alley.** Take the pepper. Drop it on the drainpipe. The dragon sneezes and drops **WARM**.
2. **Pub.** Drop WARM on the hearth. The front door thaws. Take the milk.
3. **Square.** Drop WARM on the frozen fountain, then milk on the fountain. The dragon drinks, yawns and drops **GOLDEN**. Drop GOLDEN on the lamps.
4. **Lane.** Drop GOLDEN on the darkness. Take the feather.
5. **Bell Tower.** Drop the feather on the dragon's foot. It laughs and drops **LOUD**. Drop LOUD on the bell.
6. **Bridge.** Drop LOUD on the child's "boo". The dragon gasps and drops **OPEN**.
7. **Square.** Drop OPEN on the shutters.
8. **Bridge.** Drop OPEN on the gate.
9. **Lair.** Place the four words in the order GOLDEN, LOUD, OPEN, WARM. They become **GLOW**. Drop GLOW on the dragon.

---

## 5. Opening

Shown before the first location, one line at a time.

> You came over the hill at dusk with a full pack and a good coat.
>
> You had hoped to sell something. But the baker could only tell you her bread was "very", and the innkeeper named a price of "seven".
>
> Seven what, he couldn't say.
>
> You slept behind the pub. During the night, something large leaned over you and breathed in.

---

## 6. Locations

`[square brackets]` mark interactive words. **Bold** marks restored words.

### 6.1 Alley behind the pub

**First visit**

> You wake in a narrow alley, under a crust of snow that wasn't there last night. Your [sign] is propped against the wall. Your pack has tipped over, and a pouch of [pepper] has rolled free. A rusty [drainpipe] climbs to the roof, where a [dragon] is lying with its chin on the gutter and its nose in the top of the pipe, sniffing. A [snowdrift] blocks the way to the square. The pub's back door stands ajar.

**After the sneeze**

> The alley is quiet. There is a dragon-shaped patch of bare tiles on the roof. Your [sign] is propped against the wall, next to a rusty [drainpipe] that smells strongly of pepper. A [snowdrift] blocks the way to the square.

**After thawing the snowdrift**, the last sentence becomes:

> Where the snowdrift stood, a **warm** little stream runs down to the square.

| Look at | Text |
| --- | --- |
| sign | "FINE ____ FOR SALE." It had a word in it yesterday. You were proud of that word. |
| pepper | Black pepper, best quality. You have plenty. Nobody has ever wanted plenty. |
| drainpipe | It runs straight up to the roof. Something at the top is breathing in. |
| dragon | Large, grey, and holding its mouth very carefully shut, like someone carrying eggs. |

| Drop | Result |
| --- | --- |
| pepper → drainpipe | **Solves.** You tip the pepper into the pipe. There is a long sniff. There is a longer silence. Then the dragon sneezes so hard that the snow jumps off the roof, and something small and bright lands at your feet. It is a word. It is **WARM**. The dragon looks at you, appalled, and flies off towards the square. |
| pepper → dragon | You throw a pinch at the roof. It comes back down. You sneeze. Nothing falls out of you, which is a relief and also slightly disappointing. |
| pepper → sign | FINE PEPPER FOR SALE? No. It was a grander word than that. You're almost sure. |
| WARM → snowdrift | The snowdrift considers its position, and becomes a puddle. |

> The "pepper → sign" line sets up the last joke of the game.

### 6.2 The pub

**Cold**

> The pub is as cold as a cellar. The [hearth] is laid with good logs that nobody can persuade to burn. The [innkeeper] stands behind the bar in three coats. An enormous [mug] hangs above him on a hook. The front door has [frozen shut].

**After WARM is home**

> The pub is **warm**. Fire mutters in the [hearth], and the windows have steamed over. The [innkeeper] is down to one coat and has put out a jug of [milk]. An enormous [mug] hangs above the bar. The front door drips, and swings on its hinges.

**After LOUD is home**, add:

> Someone in the corner is telling a very long story, and everyone is pretending not to have heard it before.

| Look at | Text |
| --- | --- |
| mug | It would hold a bucket and a half. There was a name on it once, four letters long. Someone has scratched it out. **(Clue 1)** |
| milk | Fresh, and very cold. |

**Innkeeper**

| When | Line |
| --- | --- |
| Cold | "C-c-can't offer you a ____ bed. It isn't ____. Nothing is." |
| WARM home | "Take the milk, it's on the house. My gran used to put a bowl out in the fountain, every night, warm. For the ____." He frowns, as if the hole in that sentence were older than the others. |
| Asked again | "Used to send it straight off to sleep. The ____, I mean. Not my gran." |

| Drop | Result |
| --- | --- |
| WARM → hearth | **Home.** The word sinks in between the logs. For a moment nothing happens. Then the whole room breathes out. |
| WARM → innkeeper (before home) | He looks better for a second, then worse. The word wants to go where the heat comes from. |
| WARM → milk | You could. But by the time you'd carried it to anyone, it would be cold again. Better to warm it where it will be drunk. |
| milk → innkeeper | "It's not for me," he says, and then can't tell you who it's for. |

### 6.3 The square

This is the village's heart and the main "before and after" of the game. The text is built from passages that change independently.

**On arrival**

> The square is ____. The [fountain] in the middle is a block of ice, and the [dragon] is curled around it, watching you with its lips pressed together. The [lamps] are unlit. The [shutters] are closed. Behind one of them, someone is being quiet. The lane to the north is completely dark. To the east there is a bridge.

| Passage | Before | After |
| --- | --- | --- |
| Opening | The square is ____. | WARM: The snow has gone soft at the edges. GOLDEN: The square is **golden**, right up to the rooftops. |
| Fountain | a block of ice | Thawed: It chatters over its stones as if it had been saving things up. |
| Lamps | unlit | GOLDEN: Every lamp is lit, and the cobbles shine like loaves. |
| Sound | Someone is being quiet. | LOUD: Two people are arguing about turnips, with real joy. |
| Shutters | closed | OPEN: The shutters are **open**, and the [baker] is leaning out to shout something rude about your coat. |

**All four words home**

> The square is **warm** and **golden** and extremely **loud**. The [fountain] chatters over its stones. Every window is **open**, and the [baker] is leaning out of hers to shout something rude about your coat. It is a good coat. You find you don't mind.

| Look at | Text |
| --- | --- |
| fountain | A carved figure stands in the middle, worn smooth by hands. It has claws. The plaque reads "G___", and the rest is gone. **(Clue 2)** |
| dragon | It doesn't look fierce. It looks as if it's waiting for someone who is late. |

| Drop | Result |
| --- | --- |
| WARM → fountain | The ice sighs and slides away. The bowl underneath is clean and warm, and about the right size for a very large cat. |
| milk → fountain (frozen) | The milk would only sit on the ice and look foolish. |
| milk → fountain (thawed) | **Solves.** You pour the milk into the warm bowl. The dragon looks at it, then at you, then at it. It drinks with its eyes shut. Then it yawns, all the way back to the last tooth, and **GOLDEN** rolls out across the stones. The dragon wakes with a start and flaps off to the bell tower. |
| GOLDEN → lamps | **Home.** The first lamp catches, and passes it on to the next. |
| OPEN → shutters | **Home.** All around the square the shutters bang back, one after another, like applause. |

### 6.4 The lane

**Dark**

> There is a lane here. You are taking that on trust. The [darkness] begins just past the end of your nose.

**Lit**

> The lane turns out to be short and rather pretty, and **golden** from end to end. A goose has been here, and left a [feather] and a strong impression. At the far end is the door of the bell tower.

| Drop | Result |
| --- | --- |
| GOLDEN → darkness | The dark goes up like a blind. There was nothing in it. There usually isn't. |
| WARM → darkness | Now it is a warm dark, which is somehow worse. |
| Trying to walk on | You take four brave steps and meet a wall. |

### 6.5 The bell tower

**With the dragon**

> The [dragon] has wound itself around the bell, three times and a bit. One [foot] hangs over the beam, pink underneath. The great [bell] swings in the draught without making a sound. There are [words] cast into its rim.

**After LOUD is home**

> The great [bell] hums to itself, still pleased. There are [words] cast into its rim. From up here you can hear the whole village talking at once.

| Look at | Text |
| --- | --- |
| words | "FOR ____, WHO KEPT US THROUGH THE WINTER." The gap is not worn or broken. It was cast that way, or it has been a gap for a very long time. **(Clue 3)** |
| foot | Surprisingly soft, for a dragon. |

| Drop | Result |
| --- | --- |
| feather → foot | **Solves.** You are very careful, and very cruel. The dragon holds out for almost four seconds. Then it laughs, a huge, creaking, out-of-practice laugh, and **LOUD** drops past you and hits the floor with a clang. The dragon leaves through the roof, still hiccuping, towards the bridge. |
| feather → dragon | You tickle a scale. It's like tickling a roof. You need somewhere softer. |
| LOUD → bell | **Home.** The bell swings, and this time the sound arrives. Below you doors bang, dogs bark, and the whole village begins to talk at once. |
| OPEN → bell | Bells are already open. That's most of what they are. |

### 6.6 The bridge

**Before the dragon arrives**

> A stone bridge crosses the river, ending in a tall shut [gate]. The boundary [marker] is half buried in snow. A [child] sits on the wall, swinging their legs and practising a very small "[boo]".

**With the dragon** (after it leaves the tower)

> A stone bridge crosses the river, ending in a tall shut [gate]. The [dragon] sits in front of it with its back to you, looking at the village lights in the water. A [child] is creeping up behind it, whispering "[boo]". Nothing is happening.

**After OPEN is home**, the gate becomes usable. Once opened:

> The gate stands **open**, and a path climbs the hill beyond it. The [child] is on the wall again, singing.

| Look at | Text |
| --- | --- |
| marker | "WELCOME TO ____FORD." The village was named after somebody. **(Clue 4)** |
| boo | It's a good "boo". It just isn't big enough yet. |

**Child**

| When | Line |
| --- | --- |
| First | "I'm going to scare it, so it goes home. It only comes here to look." |
| Asked again | "Has anyone *asked* it what it wants? I asked Mum. She went all ____." |
| Song | See below. |

**The skipping song.** The child sings this at any time after the first talk. Each gap fills when that word is home. **It is the hint for the order of the final puzzle.**

> *____ the morning,*
> *____ the bell,*
> *____ the gate,*
> *and ____ as well.*
>
> *Who kept the winter from the door?*
> *We don't say it any more.*

Complete, the first verse reads:

> ***Golden** the morning,*
> ***loud** the bell,*
> ***open** the gate,*
> *and **warm** as well.*

| Drop | Result |
| --- | --- |
| LOUD → boo (dragon here) | **Solves.** "**BOO!**" The river stops. The dragon gasps like someone caught reading another person's letters, and **OPEN** falls onto the bridge. The dragon goes straight over the gate and up the hill. The child is delighted, and then, a moment later, isn't. "It looked sad," they say. |
| LOUD → boo (dragon not here) | Not possible: the dragon arrives when LOUD is dropped. |
| OPEN → gate | The gate opens without a creak, as if it had been wanting to. |
| OPEN → child | They tell you everything they had for breakfast. |

### 6.7 The lair

> It isn't much of a cave. It is tidy. All along the walls are words, hundreds of them, sorted by size and stacked with care: BUTTER, THURSDAY, SEVENPENCE, COUSIN. The [dragon] sits in the middle with its mouth closed, because there is nothing left in it. In front of it, four [hollows] have been worn into the stone, side by side.

**Dragon**, on first talk:

> "I looked in all of them," it says. Its voice is rusty. "They used to call me something. Every night, when they put the milk out. Then they were frightened, and they stopped. And then I couldn't remember it either."
>
> "I thought one of you might have it."

**The puzzle.** Drag the four words into the four hollows. In this scene, each word's first letter is lit.

| Order | Result |
| --- | --- |
| Not yet full | The dragon leans closer. |
| Full, wrong order | The dragon reads the first letters aloud, slowly. "No," it says kindly. "But it's a nice noise." *(Words return to the player.)* |
| Wrong 3 times | From down the hill you can hear the child, singing. *(The song is shown.)* |
| **GOLDEN LOUD OPEN WARM** | The four first letters lift out of the stone and settle beside each other. Now you are holding one word. It is **GLOW**. |

**The final drop: GLOW → dragon**

> You give it back.
>
> The dragon says it once, quietly, to see if it fits. Then it says it again. And then, starting from somewhere under its ribs, for the first time in a hundred winters, it does.

---

## 7. Ending

Every remaining gap in the game fills in. The player walks back down through the village, one line per location.

> **Bridge.** WELCOME TO **GLOWFORD**.
>
> **Bell tower.** FOR **GLOW**, WHO KEPT US THROUGH THE WINTER.
>
> **Square.** Somebody has already put out the milk.
>
> **Pub.** The innkeeper takes down the enormous mug, looks at it for a while, and goes to find a chisel.
>
> **Alley.** Your sign is where you left it. The dragon has followed you. It clears its throat, a little embarrassed, and drops one last word.
>
> FINE **PEPPER** FOR SALE.
>
> "Sorry," says Glow. "It made my nose itch."

**THE END**

### Alternatives for the sign's word

- **PEPPER** (used above): a joke that pays off the very first puzzle.
- **COMPANY**, with the sign changed to "FINE COMPANY, NOT FOR SALE": warmer, less funny.
- **WORDS**: neat, but the player has just given them all away for free.

---

## 8. Default responses

Used when a combination has no text of its own. Pick one at random, without immediate repeats.

**Before a word is home, on anything but its home**

> The word tugs in your hand. It wants to go home first.

| Word | Defaults |
| --- | --- |
| WARM | It's a little cosier now. It isn't any more useful. / You warm it. It seems grateful, in its way. |
| GOLDEN | It looks expensive for a moment. / Very handsome. You resist the urge to sell it. |
| LOUD | It has nothing to say, and now it's saying it louder. / Somewhere, a dog objects. |
| OPEN | It was as open as it was ever going to be. / It opens up a little, emotionally. |
| Ordinary item | You try it. You both feel a bit silly. / No, but you like the way you think. / That would be a waste of good stock. |

---

## 9. What the engine needs

| Need | Why |
| --- | --- |
| Conditional passages inside a description | The square has five parts that change independently |
| Conditional interactions | Milk on a frozen or thawed fountain; words before and after home |
| Words as their own kind of item, in their own panel | They are never used up |
| Dragon position driven by flags | It moves after every drop |
| Talking to characters, with lines that depend on flags | Innkeeper, child, dragon |
| Ordered slots | The final puzzle |
| Intro and ending sequences | Sections 5 and 7 |
| Autosave | People will close the tab |

---

## 10. Open questions

1. The sign's last word: PEPPER, COMPANY or something else?
2. Should the child have a name?
3. Does the baker deserve a small part of her own, or is she only a voice in a window?
