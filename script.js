document.addEventListener('DOMContentLoaded', () => {
    const getGoatBtn = document.querySelector('#get-goat-btn');
    const goatContainer = document.querySelector('#goat-container');

    const scenes = [
        { title: "Коза-модниця в окулярах і шубі на подіумі", query: "fashionista female goat wearing designer sunglasses and luxury fur coat on a fashion runway, funny realistic photo" },
        { title: "Козел-модник у стильному луці та кросівках", query: "stylish male goat with beard wearing streetwear hoodie, gold chain and cool sneakers, realistic photo" },
        { title: "Коза і козел на романтичному побаченні", query: "a female goat and a male goat on a romantic dinner date with candles, funny realistic photo" },
        { title: "Компанія кіз відривається на дискотеці", query: "a group of party goats dancing wildly at a nightclub disco with neon lights and disco ball, realistic photo" },
        { title: "Кози тусять у домі престарілих і грають у шахи", query: "funny elderly goats wearing glasses and cardigans hanging out in a retirement home playing chess, realistic photo" },
        { title: "Кози літають над будинком на реактивних ранцях", query: "group of goats flying in the sky over a house wearing jetpacks, realistic photo" },
        { title: "Коза з величезним чемоданом в аеропорту", query: "a goat standing in an airport terminal holding a big suitcase and passport, realistic photo" },
        { title: "Коза-капітан на палубі корабля", query: "a goat wearing a captain hat steering a big ship in the ocean, realistic photo" },
        { title: "Коза відпочиває на пляжі в шезлонгу", query: "a goat relaxing on a tropical beach lounge chair wearing sunglasses with a coconut drink, realistic photo" },
        { title: "Коза вчиться в університеті за партою", query: "a smart goat wearing reading glasses sitting at a university desk with books, realistic photo" },
        { title: "Коза працює за ноутбуком в офісі", query: "a goat wearing a tie working seriously on a laptop in a modern office, realistic photo" },
        { title: "Закохана коза з маленькими козенятами", query: "a loving mother goat with cute baby goats in a sunny meadow, realistic photo" },
        { title: "Коза з котиком і собакою роблять селфі", query: "a goat, a cute cat and a happy dog taking a selfie together outdoors, realistic photo" },
        { title: "Коза-космонавт у відкритому космосі", query: "a goat wearing a spacesuit floating in outer space with Earth behind, realistic photo" }
    ];

    function getGoat() {
        const scene = scenes[Math.floor(Math.random() * scenes.length)];
        const seed = Math.floor(Math.random() * 1000000);
        const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(scene.query)}?width=512&height=512&nologo=true&seed=${seed}`;

        getGoatBtn.disabled = true;
        goatContainer.innerHTML = `<p>Генеруємо: «${scene.title}»... (5–10 сек)</p>`;

        const img = new Image();
        img.src = url;
        img.alt = scene.title;

        img.onload = () => {
            goatContainer.innerHTML = '';
            goatContainer.appendChild(img);

            const caption = document.createElement('p');
            caption.className = 'caption';
            caption.textContent = scene.title;
            goatContainer.appendChild(caption);

            getGoatBtn.disabled = false;
        };

        img.onerror = () => {
            goatContainer.innerHTML = `<p style="color:#ee5253;">Сервіс картинок зараз перевантажений. Натисни кнопку ще раз!</p>`;
            getGoatBtn.disabled = false;
        };
    }

    getGoatBtn.addEventListener("click", getGoat);
});
