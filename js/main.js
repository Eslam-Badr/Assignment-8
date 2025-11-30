var recipePic = document.getElementById('recipePic');
var rate = document.getElementById('rate');
var reviews = document.getElementById('reviews');
var prepTime = document.getElementById('prepTime');
var cookTime = document.getElementById('cookTime');
var serve = document.getElementById('serve');
var level = document.getElementById('level');
var country = document.getElementById('country');
var recipeName = document.getElementById('recipeName');
var discreption = document.getElementById('discreption');
var step1 = document.getElementById('step1');
var step2 = document.getElementById('step2');
var step3 = document.getElementById('step3');
var step4 = document.getElementById('step4');
var step5 = document.getElementById('step5');
var step6 = document.getElementById('step6');
var step7 = document.getElementById('step7');
var step8 = document.getElementById('step8');
var instruct1 = document.getElementById('instruct1');
var instruct2 = document.getElementById('instruct2');
var instruct3 = document.getElementById('instruct3');
var instruct4 = document.getElementById('instruct4');
var instruct5 = document.getElementById('instruct5');
var instruct6 = document.getElementById('instruct6');
var instruct7 = document.getElementById('instruct7');
var colory = document.getElementById('colory');
var protein = document.getElementById('protein');
var tip1 = document.getElementById('tip1');
var tip2 = document.getElementById('tip2');



var recipes = [
    {
        recipePic: 'img/recipe (3).jpeg',
        rate: '4.9',
        reviews: '(520 reviews)',
        prepTime: '15 min',
        cookTime: '30 min',
        serve: '4 people',
        level: 'Intermediate',
        country: 'Mexican',
        recipeName: 'Beef Tacos',
        discreption: 'Crispy tacos filled with seasoned beef and vegetables.',
        step1: 'Brown the beef.',
        step2: 'Add taco seasoning.',
        step3: 'Chop vegetables.',
        step4: 'Warm the tortillas.',
        step5: 'Add beef to tortillas.',
        step6: 'Add toppings.',
        step7: 'Drizzle sauce.',
        step8: 'Serve immediately.',
        instruct1: 'Cook beef with spices.',
        instruct2: 'Prepare toppings.',
        instruct3: 'Heat tortillas.',
        instruct4: 'Assemble tacos.',
        instruct5: 'Add sauce and crunch.',
        instruct6: 'Serve warm.',
        instruct7: 'Optional: add cheese.',
        colory: '700 kcal',
        protein: '32g',
        tip1: 'Use double tortillas for extra firmness.',
        tip2: 'Add lime juice for freshness.'
    },

    {
        recipePic: 'img/recipe (4).jpeg',
        rate: '4.3',
        reviews: '(190 reviews)',
        prepTime: '5 min',
        cookTime: '10 min',
        serve: '1 person',
        level: 'Easy',
        country: 'American',
        recipeName: 'Classic Omelette',
        discreption: 'Soft fluffy omelette with cheese.',
        step1: 'Whisk eggs.',
        step2: 'Heat butter.',
        step3: 'Pour egg mixture.',
        step4: 'Add cheese.',
        step5: 'Fold omelette.',
        step6: 'Cook until soft.',
        step7: 'Serve warm.',
        step8: 'Optional herbs.',
        instruct1: 'Beat eggs well.',
        instruct2: 'Heat pan gently.',
        instruct3: 'Add eggs.',
        instruct4: 'Add fillings.',
        instruct5: 'Fold slowly.',
        instruct6: 'Remove while still soft.',
        instruct7: 'Serve hot.',
        colory: '300 kcal',
        protein: '20g',
        tip1: 'Don’t overcook to keep it fluffy.',
        tip2: 'Use non-stick pan for best results.'
    },

    {
        recipePic: 'img/recipe (5).jpeg',
        rate: '4.8',
        reviews: '(410 reviews)',
        prepTime: '20 min',
        cookTime: '40 min',
        serve: '5 people',
        level: 'Hard',
        country: 'Japanese',
        recipeName: 'Ramen Bowl',
        discreption: 'Rich broth with noodles and toppings.',
        step1: 'Prepare broth.',
        step2: 'Boil noodles.',
        step3: 'Simmer broth for depth.',
        step4: 'Add soy and garlic.',
        step5: 'Prepare toppings.',
        step6: 'Assemble ramen.',
        step7: 'Add egg.',
        step8: 'Serve hot.',
        instruct1: 'Simmer broth for 1 hour.',
        instruct2: 'Cook noodles separately.',
        instruct3: 'Prepare toppings.',
        instruct4: 'Assemble layers.',
        instruct5: 'Pour broth.',
        instruct6: 'Add egg and garnish.',
        instruct7: 'Serve immediately.',
        colory: '680 kcal',
        protein: '30g',
        tip1: 'Slow simmering gives best flavor.',
        tip2: 'Use fresh noodles when possible.'
    },

    {
        recipePic: 'img/recipe (6).jpeg',
        rate: '4.4',
        reviews: '(260 reviews)',
        prepTime: '8 min',
        cookTime: '15 min',
        serve: '3 people',
        level: 'Easy',
        country: 'Greek',
        recipeName: 'Greek Salad',
        discreption: 'Refreshing salad with feta cheese.',
        step1: 'Chop vegetables.',
        step2: 'Add olives.',
        step3: 'Add feta cheese.',
        step4: 'Mix dressing.',
        step5: 'Toss salad.',
        step6: 'Add seasoning.',
        step7: 'Chill in fridge.',
        step8: 'Serve cold.',
        instruct1: 'Cut vegetables evenly.',
        instruct2: 'Prepare dressing.',
        instruct3: 'Combine ingredients.',
        instruct4: 'Mix gently.',
        instruct5: 'Add feta.',
        instruct6: 'Refrigerate.',
        instruct7: 'Serve chilled.',
        colory: '250 kcal',
        protein: '8g',
        tip1: 'Use fresh olive oil.',
        tip2: 'Don’t mix too hard to avoid crushing feta.'
    },

    {
        recipePic: 'img/recipe (7).jpeg',
        rate: '4.1',
        reviews: '(180 reviews)',
        prepTime: '12 min',
        cookTime: '25 min',
        serve: '3 people',
        level: 'Intermediate',
        country: 'Indian',
        recipeName: 'Chicken Curry',
        discreption: 'Spicy creamy curry with tender chicken.',
        step1: 'Marinate chicken.',
        step2: 'Sauté onions.',
        step3: 'Add spices.',
        step4: 'Add tomato puree.',
        step5: 'Add chicken.',
        step6: 'Simmer.',
        step7: 'Add cream.',
        step8: 'Serve hot.',
        instruct1: 'Prepare marinade.',
        instruct2: 'Sauté onions golden.',
        instruct3: 'Add spices and mix.',
        instruct4: 'Add chicken cubes.',
        instruct5: 'Cook until tender.',
        instruct6: 'Stir in cream.',
        instruct7: 'Garnish with cilantro.',
        colory: '720 kcal',
        protein: '42g',
        tip1: 'Use fresh spices.',
        tip2: 'Simmer slowly for better flavor.'
    },

    {
        recipePic: 'img/recipe (8).jpeg',
        rate: '4.5',
        reviews: '(300 reviews)',
        prepTime: '7 min',
        cookTime: '18 min',
        serve: '2 people',
        level: 'Easy',
        country: 'French',
        recipeName: 'Garlic Butter Shrimp',
        discreption: 'Juicy shrimp cooked in garlic butter.',
        step1: 'Clean shrimp.',
        step2: 'Heat butter.',
        step3: 'Add garlic.',
        step4: 'Add shrimp.',
        step5: 'Season well.',
        step6: 'Cook until pink.',
        step7: 'Add parsley.',
        step8: 'Serve with lemon.',
        instruct1: 'Melt butter gently.',
        instruct2: 'Add garlic.',
        instruct3: 'Cook shrimp.',
        instruct4: 'Season.',
        instruct5: 'Flip shrimp.',
        instruct6: 'Add parsley.',
        instruct7: 'Serve warm.',
        colory: '420 kcal',
        protein: '28g',
        tip1: 'Do not overcook shrimp.',
        tip2: 'Add lemon for freshness.'
    },

    {
        recipePic: 'img/recipe (9).jpeg',
        rate: '4.7',
        reviews: '(390 reviews)',
        prepTime: '6 min',
        cookTime: '12 min',
        serve: '2 people',
        level: 'Easy',
        country: 'Lebanese',
        recipeName: 'Hummus Bowl',
        discreption: 'Smooth creamy hummus topped with olive oil.',
        step1: 'Blend chickpeas.',
        step2: 'Add tahini.',
        step3: 'Add lemon.',
        step4: 'Add garlic.',
        step5: 'Blend again.',
        step6: 'Add water.',
        step7: 'Season.',
        step8: 'Serve with olive oil.',
        instruct1: 'Blend ingredients well.',
        instruct2: 'Add water slowly.',
        instruct3: 'Make smooth paste.',
        instruct4: 'Taste and adjust.',
        instruct5: 'Serve in bowl.',
        instruct6: 'Top with olive oil.',
        instruct7: 'Add paprika.',
        colory: '350 kcal',
        protein: '12g',
        tip1: 'Peel chickpeas for extra smooth hummus.',
        tip2: 'Add ice cubes while blending.'
    },

    {
        recipePic: 'img/recipe (10).jpeg',
        rate: '4.9',
        reviews: '(620 reviews)',
        prepTime: '25 min',
        cookTime: '45 min',
        serve: '6 people',
        level: 'Hard',
        country: 'Turkish',
        recipeName: 'Baked Lamb Kebabs',
        discreption: 'Juicy seasoned lamb grilled to perfection.',
        step1: 'Mix lamb with spices.',
        step2: 'Shape kebabs.',
        step3: 'Heat oven.',
        step4: 'Place on tray.',
        step5: 'Cook until brown.',
        step6: 'Flip halfway.',
        step7: 'Brush with butter.',
        step8: 'Serve hot.',
        instruct1: 'Prepare lamb mixture.',
        instruct2: 'Rest for 10 minutes.',
        instruct3: 'Shape into skewers.',
        instruct4: 'Bake in oven.',
        instruct5: 'Turn for even cooking.',
        instruct6: 'Brush with butter.',
        instruct7: 'Serve warm.',
        colory: '800 kcal',
        protein: '50g',
        tip1: 'Use metal skewers to retain heat.',
        tip2: 'Do not overmix meat.'
    },

    {
        recipePic: "img/recipe (11).jpeg",
        rate: "4.6",
        reviews: "(210 reviews)",
        prepTime: "15 min",
        cookTime: "30 min",
        serve: "4 people",
        level: "Intermediate",
        country: "Mexican",
        recipeName: "Chicken Tacos",
        discreption: "Crispy tacos filled with seasoned chicken and veggies.",
        step1: "Season chicken.",
        step2: "Cook chicken.",
        step3: "Prepare salsa.",
        step4: "Warm tortillas.",
        step5: "Fill tortillas.",
        step6: "Add toppings.",
        step7: "Serve with lime.",
        step8: "",
        instruct1: "Marinate chicken.",
        instruct2: "Cook on medium flame.",
        instruct3: "Prepare toppings.",
        instruct4: "Warm taco shells.",
        instruct5: "Assemble tacos.",
        instruct6: "Serve fresh.",
        instruct7: "",
        colory: "590 kcal",
        protein: "41g",
        tip1: "Use fresh lime juice.",
        tip2: "Add jalapeños for spice."
    }
];


function changeRecipe() {

    var random = Math.floor(Math.random() * recipes.length);
    var r = recipes[random];

    recipePic.src = r.recipePic;
    rate.innerHTML = r.rate;
    reviews.innerHTML = r.reviews;
    prepTime.innerHTML = r.prepTime;
    cookTime.innerHTML = r.cookTime;
    serve.innerHTML = r.serve;
    level.innerHTML = r.level;
    country.innerHTML = r.country;
    recipeName.innerHTML = r.recipeName;
    discreption.innerHTML = r.discreption;
    
    step1.innerHTML = r.step1;
    step2.innerHTML = r.step2;
    step3.innerHTML = r.step3;
    step4.innerHTML = r.step4;
    step5.innerHTML = r.step5;
    step6.innerHTML = r.step6;
    step7.innerHTML = r.step7;
    step8.innerHTML = r.step8;

    instruct1.innerHTML = r.instruct1;
    instruct2.innerHTML = r.instruct2;
    instruct3.innerHTML = r.instruct3;
    instruct4.innerHTML = r.instruct4;
    instruct5.innerHTML = r.instruct5;
    instruct6.innerHTML = r.instruct6;
    instruct7.innerHTML = r.instruct7;

    colory.innerHTML = r.colory;
    protein.innerHTML = r.protein;
    tip1.innerHTML = r.tip1;
    tip2.innerHTML = r.tip2;
}