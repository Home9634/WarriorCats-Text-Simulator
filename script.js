class Cat {
    constructor(prefix, suffix, clan, age, gender) {
        this.prefix = prefix
        this.suffix = suffix
        this.clan = clan;
        this.age = age;
        this.gender = gender;
        this.mate = null;
        this.kits = [];
        this.father = null;
        this.mother = null;
        this.siblings = [];
        this.apprentice = null;
        this.apprentices = []
        this.role = null
        this.queen = false
        this.lives = 1
        this.description = ''
        this.notes = ''
        this.timeOfDeath = 0
        this.deathReason = ''

        if (this.suffix == 'star') {
            this.lives = 9
        }
    }

    get name() {
        return this.getName()
    }

    getName() {
        return this.prefix + this.suffix
    }

    //toString() {
    //  return `${this.name} (${this.clan}): ${this.age} moons, ${this.gender}`;
    //}
}

// Define Clan class
class Clan {
    constructor(name, referencePopulation = 22) {
        this.name = name;
        this.referencePopulation = referencePopulation;
        this.cats = [];
        this.leader = null;
        this.deputy = null;
        this.medicineCats = []
        this.leaderHistory = []
        this.deputyHistory = []
        this.medicineCatsHistory = []
    }

    checkRoles() {
        if (this.leader.lives == 0) {
            this.leaderHistory.push(this.leader)
            this.leader = null
        }
        if (this.deputy.lives == 0) {
            this.deputyHistory.push(this.deputy)
            this.deputy = null
        }

        if (this.leader == null) {
            this.leader = this.getLeader(this.cats)
            this.leader.role = 'leader'
            this.leader.lives = 9
            this.leader.suffix = 'star'
            if (this.deputy == this.leader) {
                this.deputyHistory.push(this.deputy)
            }
            this.deputy = null
        }
        if (this.deputy == null) {
            this.deputy = GetDeputy(this.cats)
            this.deputy.role = 'deputy'
        }

        this.cats.forEach(cat => {
            if (cat.role == 'apprentice' && cat.mentor.role == 'dead') {
                cat.mentor = GetMentor(this.cats)
            }
            if (cat.role == 'dead' && this.medicineCats.includes(cat)) {
                this.medicineCats.splice(this.medicineCats.indexOf(cat), 1)
            }
        })
    }

    getLeader() {
        let newLeader = this.deputy
        if (newLeader == null) {
            newLeader = GetDeputy(this.cats)
        }
        return newLeader
    }

    //toString() {
    //    return `${this.name} Clan (${this.cats.length} cats)`;
    //}
}

function Random(highest, lowest = 0) {
    return Math.floor(Math.random() * (highest + 1 - lowest)) + lowest
}

function Choose(array) {
    return array[Random(array.length - 1)]
}

function CapFirstWord(word) {
    word = word.split('')
    word[0] = word[0].toUpperCase()
    return word.join('')
}

function DetermineGender(cats) {
    let males = cats.filter(cat => cat.gender == 'male').length
    let females = cats.length - males
    if (males > females) {
        return 'female'
    } else {
        return 'male'
    }
}

const prefixes = [
    "Acorn", "Adder", "Alder", "Amber", "Ant", "Apple", "Arch", "Ash", "Aspen", "Badger", "Bark", "Bay", "Bee",
    "Beech", "Beetle", "Bella", "Berry", "Big", "Billy", "Birch", "Bird", "Black", "Blaze", "Blizzard", "Bloom",
    "Blossom", "Blue", "Bluebell", "Boulder", "Bounce", "Bracken", "Bramble", "Brave", "Breeze", "Briar", "Bright",
    "Brindle", "Bristle", "Broken", "Brook", "Brown", "Brush", "Bubbling", "Bug", "Bumble", "Buzzard", "Cedar",
    "Cherry", "Chestnut", "Chive", "Cinder", "Cinnamon", "Claw", "Clear", "Cloud", "Clover", "Cone",
    "Copper", "Creek", "Cricket", "Crooked", "Crouch", "Crow", "Curl", "Curly", "Cypress", "Daisy", "Dandelion",
    "Dangling", "Dapple", "Dark", "Dawn", "Dead", "Deer", "Dew", "Doe", "Dove", "Down", "Drizzle",
    "Drift", "Duck", "Dusk", "Dust", "Eagle", "Ebony", "Echo", "Eel", "Elder", "Ember", "Fallen",
    "Fallow", "Fawn", "Feather", "Fennel", "Fern", "Ferret", "Fidget", "Fin", "Finch", "Fir", "Fire",
    "Flail", "Flame", "Flash", "Flax", "Fleet", "Flicker", "Flint", "Flip", "Flower", "Flutter", "Fly", "Fog",
    "Fox", "Freckle", "Fringe", "Frog", "Frond", "Frost", "Furze", "Fuzzy", "Gale", "Golden", "Goose",
    "Gorse", "Grass", "Gravel", "Gray", "Green", "Gull", "Hail", "Half", "Hare", "Harry", "Harvey",
    "Hatch", "Haven", "Hawk", "Hay", "Hazel", "Heather", "Heavy", "Heron", "Hickory", "Hill", "Hollow",
    "Holly", "Honey", "Hoot", "Hop", "Hope", "Hound", "Ice", "Ivy", "Jagged", "Jay", "Jump", "Juniper", "Kestrel", "Kink", "Kite", "Lake", "Larch", "Lark", "Lavender",
    "Leaf", "Leopard", "Lichen", "Light", "Lightning", "Lily", "Lion", "Little", "Lizard", "Log",
    "Long", "Lost", "Loud", "Low", "Lynx", "Maggot", "Mallow", "Maple", "Marigold", "Marsh", "Meadow",
    "Midge", "Milk", "Milkweed", "Minnow", "Mint", "Mist", "Mistle", "Misty", "Mole", "Monkey", "Moon",
    "Morning", "Moss", "Mossy", "Moth", "Mottle", "Mouse", "Mud", "Mumble", "Myrtle", "Nectar",
    "Needle", "Nettle", "Newt", "Night", "Nut", "Oak", "Oat", "Odd", "Olive", "One", "Otter",
    "Owl", "Pale", "Parsley", "Patch", "Pear", "Pebble", "Perch", "Petal", "Pigeon", "Pike", "Pine",
    "Pink", "Plum", "Pod", "Pool", "Poppy", "Pounce", "Prickle", "Primrose", "Puddle", "Quail", "Quick", "Quiet",
    "Rabbit", "Ragged", "Rain", "Rat", "Raven", "Red", "Reed", "Ridge", "Riley", "Ripple", "River",
    "Robin", "Rock", "Rook", "Root", "Rose", "Rowan", "Rubble", "Running", "Rush", "Russet", "Rye", "Sage",
    "Sand", "Sandy", "Scorch", "Sedge", "Seed", "Shade", "Shadow", "Sharp", "Shattered", "Sheep", "Shell", "Shimmer",
    "Shining", "Shivering", "Short", "Shred", "Shrew", "Shy", "Silver", "Sky", "Slate", "Sleek", "Slight", "Sloe",
    "Small", "Smoke", "Snail", "Snake", "Snap", "Sneeze", "Snip", "Snook", "Snow", "Soft", "Song", "Soot",
    "Sorrel", "Spark", "Sparrow", "Speckle", "Spider", "Spike", "Spire", "Splash", "Spot", "Spotted",
    "Squirrel", "Stag", "Starling", "Star", "Stem", "Stoat", "Stone", "Stork", "Storm", "Stream", "Strike",
    "Stripe", "Stumpy", "Sun", "Sunny", "Swallow", "Swamp", "Swan", "Sweet", "Swift", "Tall", "Talon", "Tangle",
    "Tansy", "Tawny", "Thistle", "Thorn", "Thrift", "Thrush", "Thunder", "Tiger", "Timber", "Tiny", "Toad", "Torn",
    "Trout", "Tulip", "Tumble", "Turtle", "Twig", "Vine", "Violet", "Vixen", "Vole", "Wasp", "Wave", "Weasel", "Web",
    "Weed", "Wet", "Whisker", "Whisper", "Whistle", "White", "Whorl", "Wild", "Willow", "Wind", "Wish", "Wolf",
    "Wood", "Woolly", "Wren", "Yarrow", "Yellow", "Yew"
]
const suffixes = [
    "bark",
    "beam",
    "bee",
    "belly",
    "berry",
    "bird",
    "blaze",
    "bloom",
    "blossom",
    "branch",
    "breeze",
    "briar",
    "bright",
    "brook",
    "burr",
    "burrow",
    "bush",
    "claw",
    "cloud",
    "crawl",
    "creek",
    "dapple",
    "dawn",
    "dusk",
    "dust",
    "ear", "ear",
    "eater",
    "eye",
    "eyes",
    "face",
    "fall",
    "fang",
    "feather",
    "fern",
    "fire",
    "fish",
    "flake",
    "flame",
    "flight",
    "flower",
    "foot",
    "frost",
    "fur", "fur", "fur",
    "gorse",
    "hawk",
    "haze",
    "heart",
    "ice",
    "jaw",
    "leaf",
    "leap",
    "leg",
    "light",
    "mask",
    "minnow",
    "mist",
    "moon",
    "mouse",
    "muzzle",
    "needle",
    "nose",
    "pad",
    "peak",
    "pelt",
    "petal",
    "pool",
    "poppy",
    "pounce",
    "puddle",
    "rose",
    "ripple",
    "runner",
    "scar",
    "scratch",
    "seed",
    "shade",
    "shell",
    "shine",
    "sight",
    "skip",
    "sky",
    "slip",
    "snout",
    "snow",
    "song",
    "speck",
    "speckle",
    "spirit",
    "splash",
    "spot",
    "spots",
    "spring",
    "stalk",
    "stem",
    "step",
    "stone",
    "storm",
    "stream",
    "strike",
    "stripe",
    "swoop",
    "tail", "tail", "tail",
    "talon",
    "teeth",
    "thistle",
    "thorn",
    "throat",
    "toe",
    "tooth",
    "tuft",
    "watcher",
    "water",
    "whisker",
    "whisper",
    "whistle",
    "willow",
    "wind",
    "wing",
    "wish"
]
let clanNames = ['riverclan', 'shadowclan', 'windclan', 'thunderclan', 'skyclan']
let clans = {}
let moons = 0
let selectedCat

document.addEventListener("keypress", (event) => {
    if (event.key === "p") {
        ProgressMoon();
    }
})

function GetDeputy(cats) {
    cats = cats.filter(cat => cat.role == 'warrior')
    let catChances = []
    cats.forEach(cat => {
        if (cat.apprentices.length > 0 || cat.apprentice) {
            catChances.push(cat)
            catChances.push(cat)
            catChances.push(cat)
            if (Random(1) == 0) {
                catChances.push(cat)
            }
        } else if (cat.age > 45) {
            catChances.push(cat)
            catChances.push(cat)
        } else {
            catChances.push(cat)
        }
    })

    return Choose(catChances)
}

function GetMentor(cats) {
    let medicineCats = cats.filter(cat => cat.role == 'medicine')
    let medicineCatsApprentices = medicineCats.filter(cat => cat.apprentice != null)
    cats = cats.filter(cat => (cat.role == 'warrior' || cat.role == 'deputy' || cat.role == 'leader') && cat.apprentice == null)
    cats = cats.filter(cat => cat.age > 22)


    console.log(medicineCats.length, medicineCatsApprentices.length)

    if (medicineCats.length == 1 && medicineCatsApprentices.length == 0) {
        cats = medicineCats
    }
    console.log(cats)

    return Choose(cats)
}

function FillUpClan(clanName) {
    let clan = new Clan(clanName, 30)
    let cats = []

    leader: {
        let prefix = Choose(prefixes)
        let suffix = 'star'
        let gender = Random(1) == Random(1) ? 'male' : 'female'
        let age = Random(28, 90)
        let cat = new Cat(prefix, suffix, clanName, age, gender)
        cat.role = 'leader'
        clan.leader = cat
        cats.push(cat)
    }

    warriors: for (let i = 0; i < 17; i++) {
        let prefix = Choose(prefixes)
        let suffix = Choose(suffixes)
        let gender = DetermineGender(cats)

        age = Random(16, 80)

        let cat = new Cat(prefix, suffix, clanName, age, gender)
        cat.role = 'warrior'

        if (cat.age > 72) {
            if (Random(72, 84) < cat.age) {
                cat.role = 'elder'
            }
        }

        cats.push(cat)
    }

    medicineCats: {
        for (let i = 0; i < Random(1, 2); i++) {
            let prefix = Choose(prefixes)
            let suffix = Choose(suffixes)
            let gender = DetermineGender(cats)
            let age = Random(20, 60)
            let cat = new Cat(prefix, suffix, clanName, age, gender)
            cat.role = 'medicine'

            cats.push(cat)
            clan.medicineCats.push(cat)
        }
    }

    apprentices: for (let i = 0; i < Random(0, 3); i++) {
        let prefix = Choose(prefixes)
        let suffix = 'paw'
        let age = Random(6, 15)
        let gender = DetermineGender(cats)

        let cat = new Cat(prefix, suffix, clanName, age, gender)
        let mentor = GetMentor(cats)

        cat.role = 'apprentice'
        cat.mentor = mentor
        mentor.apprentice = cat

        cats.push(cat)
    }

    mates: {
        let eligibleCats = cats.filter(cat => cat.age > 20 && cat.role != 'medicine')
        let desiredAmount = Math.ceil(0.75 * eligibleCats.length)
        let matedCats = 0
        eligibleCats.forEach(cat => {
            if (cat.mate || matedCats >= desiredAmount) {
                matedCats++
                return
            }
            if (Random(6) == 0) {
                return
            }

            let gay = false

            if (Random(15) == 0) {
                gay = true
            }

            let kin = []
            kin = kin.concat(cat.mother, cat.father, cat.siblings)

            let remainingCats = eligibleCats.filter(tempCat => !tempCat.mate && tempCat != cat && !kin.includes(tempCat) && Math.abs(tempCat.age - cat.age) <= Random(10, 20) && (tempCat.gender != cat.gender && gay == false))

            if (remainingCats.length == 0) {
                return
            }

            let mate = Choose(remainingCats)
            cat.mate = mate
            mate.mate = cat
            matedCats++

        })
    }

    kits: for (let i = 0; i < Random(2); i++) {
        let chance = Random(0, 100)
        let amount = 0

        if (chance > 50) {
            amount = 2
        } else if (chance > 30) {
            amount = 3
        } else if (chance > 15) {
            amount = 1
        } else if (chance > 5) {
            amount = 4
        } else {
            amount = 0
        }

        if (amount == 0) {
            continue
        }

        let age = Random(0, 5)
        let litter = []

        for (let i = 0; i < amount; i++) {
            let prefix = Choose(prefixes)
            let suffix = 'kit'
            let gender = DetermineGender(cats)
            let cat = new Cat(prefix, suffix, clanName, age, gender)
            cat.role = 'kit'
            litter.push(cat)
            cats.push(cat)
        }

        let eligibleParents = cats.filter(cat => cat.role == 'warrior' && cat.mate && cat.gender == 'female' && cat.age < 60 && (cat.age - litter[0].age) > 22)
        let mother = Choose(eligibleParents)

        if (!mother) {
            break kits
        }

        let father = mother.mate
        mother.kits = litter
        father.kits = litter
        mother.role = true

        for (let i = 0; i < litter.length; i++) {
            let siblings = litter.filter(cat => cat != litter[i])
            litter[i].siblings = siblings
            litter[i].mother = mother
            litter[i].father = father
        }

    }

    deputy: {
        let cat = GetDeputy(cats)
        clan.deputy = cat
        cat.role = 'deputy'
    }



    clan.cats = cats

    clans[clanName] = clan
    console.log(clans)
}

function FillUpClans() {
    clanNames.forEach(clan => {
        FillUpClan(clan)
        UpdateClanDiv(clan)
    })
}

function UpdateClanDivs() {
    clanNames.forEach(clan => {
        UpdateClanDiv(clan)
    })
}

function UpdateClanDiv(clanName) {

    function DisplayApprentice(cat) {
        let apprenticeDiv = document.createElement('div')
        apprenticeDiv.setAttribute('style', 'display:inline')
        apprenticeDiv.innerHTML = `${cat.apprentice.name}`
        apprenticeDiv.addEventListener("click", function () {
            DisplayCat(cat.apprentice)
        })

        labelDiv = document.createElement('span')
        bracketDiv = document.createElement('span')
        labelDiv.innerHTML = '(Apprentice: '
        bracketDiv.innerHTML = ')'

        clanDiv.appendChild(labelDiv)
        clanDiv.appendChild(apprenticeDiv)
        clanDiv.appendChild(bracketDiv)
    }

    let clan = clans[clanName]
    let clanDiv = document.getElementById(clanName)
    clanDiv.innerHTML = `Population: ${clan.cats.length}`

    let leaderHeading = document.createElement('h3')
    let leaderDiv = document.createElement('div')
    leaderHeading.innerHTML = 'Leader'
    leaderDiv.innerHTML = clan.leader.name
    leaderDiv.addEventListener("click", function () {
        DisplayCat(clan.leader)
    })

    clanDiv.appendChild(leaderHeading)
    clanDiv.appendChild(leaderDiv)

    if (clan.leader.apprentice) {
        DisplayApprentice(clan.leader)
    }

    let deputyHeading = document.createElement('h3')
    let deputyDiv = document.createElement('div')
    deputyHeading.innerHTML = 'Deputy'
    deputyDiv.innerHTML = clan.deputy.name
    deputyDiv.addEventListener("click", function () {
        DisplayCat(clan.deputy)
    })

    clanDiv.appendChild(deputyHeading)
    clanDiv.appendChild(deputyDiv)

    if (clan.deputy.apprentice) {
        DisplayApprentice(clan.deputy)
    }

    let medicineHeading = document.createElement('h3')
    medicineHeading.innerHTML = 'Medicine Cats'
    clanDiv.appendChild(medicineHeading)

    clan.medicineCats.forEach((cat, index) => {
        let medicineDiv = document.createElement('div')
        medicineDiv.addEventListener("click", () => {
            DisplayCat(cat)
        })

        medicineDiv.innerHTML = cat.name
        clanDiv.appendChild(medicineDiv)

        if (cat.apprentice) {
            DisplayApprentice(cat)
        }

    })

    let warriorsHeading = document.createElement('h3')
    warriorsHeading.innerHTML = 'Warriors'
    clanDiv.appendChild(warriorsHeading)

    clan.cats.forEach(cat => {
        if (cat.role == 'warrior') {
            let warriorDiv = document.createElement('div')
            warriorDiv.innerHTML = `${cat.name}`
            warriorDiv.addEventListener("click", function () {
                DisplayCat(cat)
            })

            clanDiv.appendChild(warriorDiv)

            if (cat.apprentice) {
                DisplayApprentice(cat)
            }
        }
    })

    let queensHeading = document.createElement('h3')
    queensHeading.innerHTML = 'Queens'
    clanDiv.appendChild(queensHeading)

    clan.cats.forEach(cat => {
        if (cat.queen) {
            let queenDiv = document.createElement('div')
            queenDiv.innerHTML = `${cat.name}`
            queenDiv.addEventListener("click", function () {
                DisplayCat(cat)
            })
            clanDiv.appendChild(queenDiv)

            let kits = cat.kits.filter(kit => kit.role == 'kit')

            if (kits.length > 0) {
                labelDiv = document.createElement('span')
                bracketDiv = document.createElement('span')
                labelDiv.innerHTML = '(Kits: '
                bracketDiv.innerHTML = ')'

                clanDiv.appendChild(labelDiv)

                kits.forEach((kit, index) => {
                    let kitDiv = document.createElement('div')
                    let seperatorSpan = document.createElement('span')
                    seperatorSpan.innerHTML = ', '
                    kitDiv.setAttribute('style', 'display: inline')
                    kitDiv.innerHTML = kit.name
                    kitDiv.addEventListener("click", function () {
                        DisplayCat(kit)
                    })
                    clanDiv.appendChild(kitDiv)

                    if (index != kits.length - 1) {
                        clanDiv.appendChild(seperatorSpan)
                    }
                })

                clanDiv.appendChild(bracketDiv)
            }


        }
    })

    let elderHeading = document.createElement('h3')
    elderHeading.innerHTML = 'Elders'
    clanDiv.appendChild(elderHeading)

    clan.cats.forEach(cat => {
        if (cat.role == 'elder') {
            let elderDiv = document.createElement('div')
            elderDiv.innerHTML = `${cat.name}`
            elderDiv.addEventListener("click", function () {
                DisplayCat(cat)
            })

            clanDiv.appendChild(elderDiv)
        }
    })

    for (let i = 0; i < clanDiv.childNodes.length; i++) {
        const childNode = clanDiv.childNodes[i];

        if (childNode.nodeType === 1 && childNode.tagName.toLowerCase() === 'div') {
            childNode.classList.add(`${clanName}-glow`);
        }
    }


}

function UpdateClan(clanName) {
    let clan = clans[clanName]
    let deaths = 0
    clan.cats.forEach(cat => {

        cat.age++

        if (cat.role == 'kit') {
            if (cat.age >= 6) {
                cat.role = 'apprentice'
                cat.mentor = GetMentor(clan.cats)
                cat.mentor.apprentice = cat
                cat.suffix = 'paw'
            }
        }

        if (cat.queen) {
            let kits = cat.kits.filter(kit => kit.age < 6)
            if (kits.length == 0) {
                cat.queen = false
            }
        }

        if (cat.role == 'apprentice') {
            let type = cat.mentor.role
            let chance
            if (type == 'warrior') {
                // 11-15 age. 
                let chances = {
                    "11": 0.1,
                    "12": 0.4,
                    "13": 0.6,
                    "14": 0.8,
                    "15": 1
                }
                chance = chances[`${cat.age}`]
            }
            if (type == 'medicine') {
                // 13-17 age.
                let chances = {
                    "13": 0.1,
                    "14": 0.25,
                    "15": 0.6,
                    "16": 0.8,
                    "17": 1
                }
                chance = chances[`${cat.age}`]
            }
            if (Math.random() <= chance) {
                cat.role = type
                cat.suffix = Choose(suffixes)
                cat.mentor.apprentices.push(cat.mentor.apprentice)
                cat.mentor.apprentice = null
                cat.mentor = null
                if (type == 'medicine') {
                    clan.medicineCats.push(cat)
                }
            }

        }

        if (cat.role == 'warrior') {
            if (cat.age > 70 && cat.apprentice == null) {
                if (Random(70, 84) < cat.age) {
                    cat.role = 'elder'
                }
            }
        }

        mates: {
            let eligibleCats = clan.cats.filter(cat => cat.age > 20 && cat.role != 'medicine')
            let desiredAmount = Math.ceil(0.75 * eligibleCats.length)
            let matedCats = 0
            eligibleCats.forEach(cat => {
                if (cat.mate || matedCats >= desiredAmount) {
                    matedCats++
                    return
                }
                if (Random(6) == 0) {
                    return
                }

                let gay = false

                if (Random(15) == 0) {
                    gay = true
                }

                let kin = []
                kin.concat(cat.mother, cat.father, cat.siblings)

                let remainingCats = eligibleCats.filter(tempCat => !tempCat.mate && tempCat != cat && !kin.includes(tempCat) && Math.abs(tempCat.age - cat.age) <= Random(10, 20) && (tempCat.gender != cat.gender && gay == false))

                if (remainingCats.length == 0) {
                    return
                }

                let mate = Choose(remainingCats)
                cat.mate = mate
                mate.mate = cat
                matedCats++

            })
        }

        let population = clan.cats.length
        let referencePopulation = clan.referencePopulation

        let deathChance = 1
        let kitsChance = 5
        let totalKits = clan.cats.reduce((sum, cat) => cat.role == 'kit' ? sum += 1 : sum += 0, 0)

        console.log('Total Kits: ' + totalKits)
        console.log('Population: ' + population)
        console.log('Reference: ' + referencePopulation)

        if (population > referencePopulation) {
            deathChance = 5
            kitsChance = 1
        }
        if (referencePopulation > population) {
            kitsChance = 10
            kitsRequired = referencePopulation - population
            deathChance += kitsRequired
        }

        if (cat.role == 'elder') {
            deathChance += 50
        }
        if (cat.role == 'leader') {
            deathChance += 10
        }
        if (cat.role == 'apprentice') {
            deathChance += 25
        }
        if (cat.role == 'kit') {
            deathChance += 25
        }
        if (cat.role == 'medicine') {
            deathChance += 20
        }

        naturalDeath: if (Random(50, 180) < cat.age - deathChance) {
            if (deaths > Random(2)) {
                break naturalDeath
            }
            //if (Random(3) == 0) {
            //  break naturalDeath
            //}
            if (cat.role == 'medicine') {
                let medicineCats = clan.cats.filter(cat => cat.role == 'medicine')
                if (medicineCats.length < 2) {
                    break naturalDeath
                }
            }
            console.log(`L-O-L ${cat.name} is dead.`)
            killCat(cat, "Natural Death")

            if (cat.lives == 0) {
                deaths++
            }
        }

        kits: if (Random(100) < kitsChance) {
            if (cat.mate && cat.mate.role != 'dead' && cat.gender == 'female' && cat.role != 'deputy' && cat.role != 'dead') {
                let lastKits
                cat.kits.forEach(kit => {
                    if (kit.age < lastKits) {
                        lastKits = kit.age
                    }
                })

                if (lastKits < 10) {
                    break kits
                }

                let chance = Random(100)
                let amount = 0
                if (chance > 60) {
                    amount = 2
                } else if (chance > 55) {
                    amount = 3
                } else if (chance > 40) {
                    amount = 1
                } else if (chance > 22) {
                    amount = 4
                } else if (chance > 20) {
                    amount = 0
                }

                if (totalKits + amount > 5) {
                    amount = 5 - totalKits
                }

                if (amount <= 0) {
                    break kits
                }

                let age = 0
                let litter = []

                for (let i = 0; i < amount; i++) {
                    let prefix = Choose(prefixes)
                    let suffix = 'kit'
                    let gender = DetermineGender(clan.cats)

                    let cat = new Cat(prefix, suffix, clan.name, age, gender)
                    cat.role = 'kit'

                    clan.cats.push(cat)
                    litter.push(cat)
                }

                litter.forEach(kit => {
                    kit.siblings = litter.filter(tempKit => tempKit != kit)
                    kit.siblings = kit.siblings.concat(cat.kits)
                    kit.mother = cat
                    kit.father = cat.mate
                })

                cat.kits.forEach(kit => {
                    kit.siblings = kit.siblings.concat(litter)
                })

                cat.queen = true
                cat.kits = cat.kits.concat(litter)
                cat.mate.kits = cat.mate.kits.concat(litter)

                console.log(`Wowie new litter of ${litter.map(kit => kit.name)}`)
            }
        }


        clan.checkRoles()

    })

    clan.cats = clan.cats.filter(cat => cat.role != 'dead')
    console.log(clan.cats)

    clans[clanNames] = clan
    console.log(clan)
}

function ProgressMoon() {
    let moonIncrement = document.getElementById('progress-input').value
    if (isNaN(moonIncrement) || moonIncrement.length == 0) {
        moonIncrement = 1
    } else {
        moonIncrement = Number(moonIncrement)
    }
    moons += moonIncrement
    let moonCounter = document.getElementById('moon-counter')
    moonCounter.innerHTML = `Moons: ${moons}`

    for (let i = 0; i < moonIncrement; i++) {
        clanNames.forEach(clan => {
            UpdateClan(clan)
        })
    }

    UpdateClanDivs()
    DisplayCat(selectedCat)
}

function killCat(cat, reason) {

    cat.lives--
    let clan = clans[cat.clan]

    console.log(clan)

    if (cat.lives <= 0) {
        cat.role = 'dead'
        cat.timeOfDeath = moons
        cat.deathReason = reason
        clan.checkRoles()

        if (cat.role == 'queen') {
            // Transfer kits to another possible female. If under 3 moons, to a female, else either female or male
        }

        UpdateClanDiv(cat.clan)
    }
}

function killCatManual() {
    killCat(selectedCat, "Killed by Gamemaster :(")
    DisplayCat(selectedCat)
}

function DisplayCat(cat) {

    selectedCat = cat

    function CreateElement(relation, relationCat) {
        let topic = document.createElement('span')
        let topicString = CapFirstWord(relation)
        topic.innerHTML = `${topicString}: `
        displayDiv.appendChild(topic)

        if (!relationCat) {
            relationCat = cat[relation]
        }

        if (relationCat.length > 0) {
            for (let i = 0; i < relationCat.length; i++) {
                let div = document.createElement('div')
                let seperator = document.createElement('span')
                div.setAttribute('style', 'display: inline')
                seperator.innerHTML = ', '
                div.innerHTML = relationCat[i].name
                div.addEventListener("click", function () {
                    DisplayCat(relationCat[i])
                })

                displayDiv.appendChild(div)
                if (relationCat.length - 1 != i) {
                    displayDiv.appendChild(seperator)
                }

            }
        } else {
            let div = document.createElement('div')
            div.setAttribute('style', 'display: inline')
            div.innerHTML = relationCat.name
            div.addEventListener("click", function () {
                DisplayCat(relationCat)
            })

            displayDiv.appendChild(div)
        }

        displayDiv.appendChild(document.createElement('br'))
    }

    let displayDiv = document.getElementById('cat-display')
    displayDiv.innerHTML = ''

    let role = CapFirstWord(cat.role)
    if (cat.role == 'medicine') {
        role = 'Medicine Cat'
    }
    let age = `${cat.age} moons | ${Math.floor(cat.age / 12)} years and ${cat.age % 12} moons`
    let lives
    if (cat.lives > 0) {
        lives = 'Alive'
    } else {
        lives = 'Dead'
    }
    if (cat.role == 'leader') {
        lives = cat.lives
    }

    displayDiv.innerHTML += `<h2>${cat.name}</h2>`
    let displayText = `Clan: ${CapFirstWord(cat.clan)}<br>
  Lives: ${lives}<br>
  Role: ${role}<br>
  Age: ${age}<br>
  `
    if (cat.timeOfDeath > 0) {
        displayText += `Time of death: ${cat.timeOfDeath} moons [${moons - cat.timeOfDeath} moons ago]<br>`
    }
    if (cat.deathReason.length > 0) {
        displayText += `Reason of death: ${cat.deathReason}<br>`
    }

    displayText += `Gender: ${CapFirstWord(cat.gender)}<br>`

    displayDiv.innerHTML += displayText


    if (cat.apprentice) {
        CreateElement('apprentice')
    }

    if (cat.mentor) {
        CreateElement('mentor')
    }

    displayDiv.innerHTML += `<br><b>Family</b><br><br>`

    if (cat.mother) {
        CreateElement('mother')
    }
    if (cat.father) {
        CreateElement('father')
    }
    if (cat.mate) {
        CreateElement('mate')
    }
    if (cat.siblings.length > 0) {
        CreateElement('siblings')
    }
    if (cat.kits.length > 0) {
        let kits = cat.kits
        let genders = { 'male': [], 'female': [] }
        kits.forEach(cat => {
            genders[cat.gender].push(cat)
        })
        if (genders.female.length > 0) {
            CreateElement('daughters', genders.female)
        }
        if (genders.male.length > 0) {
            CreateElement('sons', genders.male)
        }
    }

    for (let i = 0; i < displayDiv.childNodes.length; i++) {
        const childNode = displayDiv.childNodes[i];

        if (childNode.nodeType === 1 && childNode.tagName.toLowerCase() === 'div') {
            childNode.classList.add(`${cat.clan}-glow`);
        }
    }

    displayDiv.innerHTML += "<h2>Actions:</h2>"

    let buttonsDiv = document.createElement('div')
    buttonsDiv.setAttribute("id", "cat-display-buttons")
    buttonsDiv.setAttribute("class", "flex-container")

    if (cat.lives > 0) {
        let killButton = document.createElement('button')
        killButton.setAttribute('id', 'kill-button')
        killButton.setAttribute("class", "cat-display-button")
        killButton.setAttribute('onclick', `killCatManual()`)
        killButton.innerHTML = 'Kill'
        buttonsDiv.appendChild(killButton)
    }

    displayDiv.appendChild(buttonsDiv)

}

function DisplayFamilyTree(cat) {

}

FillUpClans()