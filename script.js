// Article data
const articles = {
    1: {
        title: "Histoire de la Gastronomie Française",
        image: "https://via.placeholder.com/800x400?text=Gastronomie+Française",
        content: `
            <p>La gastronomie française est reconnue mondialement comme l'une des plus prestigieuses traditions culinaires. Ses origines remontent au Moyen Âge, mais c'est à partir du 17ème siècle qu'elle s'est développée et formalisée, devenant progressivement un véritable art de vivre.</p>

            <h2>Les origines médiévales</h2>
            <p>Au Moyen Âge, la cuisine française était très épicée et riche en saveurs exotiques. Les plats étaient souvent compliqués et richement décorés. C'est pendant cette période que les premières recettes de rôtis et de sauces complexes ont été développées.</p>

            <h2>L'époque de la Renaissance</h2>
            <ul>
                <li><strong>Influence italienne</strong> : Apport de nouvelles techniques et ingrédients</li>
                <li><strong>Raffinement des techniques</strong> : Développement des sauces mère</li>
                <li><strong>Codification</strong> : Premiers traités de cuisine formels</li>
            </ul>

            <h2>Le siècle d'or de la cuisine française</h2>
            <p>Entre le 18ème et 20ème siècles, la France a établi les fondements de la cuisine moderne. Le chef Auguste Escoffier a révolutionné la gastronomie en codifiant les techniques et en simplifiant les présentations.</p>

            <h2>Les trois sauces mère</h2>
            <ul>
                <li>Sauce Béchamel : base blanche</li>
                <li>Sauce Espagnole : sauce brune</li>
                <li>Sauce Velouté : bouillon lié au roux</li>
            </ul>

            <h2>La cuisine contemporaine</h2>
            <p>Aujourd'hui, la gastronomie française continue à évoluer, alliant tradition et innovation. Les chefs modernes repoussent les frontières tout en respectant les principes fondamentaux de cette noble art culinaire.</p>
        `
    },
    2: {
        title: "Techniques Culinaires Essentielles",
        image: "https://via.placeholder.com/800x400?text=Techniques+Culinaires",
        content: `
            <p>La maîtrise des techniques culinaires est fondamentale pour tout cuisinier professionnel. Ces méthodes et savoir-faire transmis au fil des générations constituent la base de la cuisine de qualité et de la haute gastronomie.</p>

            <h2>Les découpes de base</h2>
            <ul>
                <li><strong>Brunoise</strong> : Dés de 1-2mm, utilisée pour les garnitures fines</li>
                <li><strong>Julienne</strong> : Bâtonnets de 2-3mm, pour les garnitures et salades</li>
                <li><strong>Chiffonade</strong> : Fines lamelles, typique pour les herbes et légumes tendres</li>
                <li><strong>Tournée</strong> : Formes régulières, technique classique française</li>
            </ul>

            <h2>Les modes de cuisson</h2>
            <p>Chaque méthode de cuisson apporte des propriétés spécifiques aux aliments :</p>
            <ul>
                <li><strong>Poêlage</strong> : Cuisson rapide à température élevée</li>
                <li><strong>Braisage</strong> : Cuisson lente en environnement humide</li>
                <li><strong>Pochage</strong> : Cuisson lente et douce dans un liquide</li>
                <li><strong>Rôtissage</strong> : Cuisson au four avec circulation d'air chaud</li>
            </ul>

            <h2>La préparation des sauces</h2>
            <p>La préparation de sauces maison est essentielle. Elle commence par la création d'un fond (stock) savoureux, qui sert de base à tous les types de sauces. La liaison (roux, beurre manié, fécule) épaissit la sauce pour obtenir la consistance idéale.</p>

            <h2>Le dressage et la présentation</h2>
            <p>La présentation d'un plat est aussi importante que son goût. Le dressage doit être stratégique, avec des éléments bien placés, une assiette équilibrée et une attention particulière aux couleurs et aux textures.</p>
        `
    },
    3: {
        title: "Cuisine Fusion & Tendances Modernes",
        image: "https://via.placeholder.com/800x400?text=Cuisine+Moderne",
        content: `
            <p>La cuisine actuelle se caractérise par son dynamisme et son ouverture aux influences du monde entier. Les chefs contemporains fusionnent les traditions avec l'innovation, créant ainsi des expériences culinaires uniques et surprenantes.</p>

            <h2>La cuisine fusion</h2>
            <p>La fusion culinaire combine les techniques et saveurs de plusieurs traditions culinaires pour créer quelque chose de nouveau. Elle permet aux chefs d'explorer des combinaisons inattendues tout en respectant l'essence de chaque tradition.</p>

            <h2>Tendances actuelles</h2>
            <ul>
                <li><strong>Farm to table</strong> : Utilisation d'ingrédients locaux et de saison</li>
                <li><strong>Cuisine durable</strong> : Respect de l'environnement et réduction des déchets</li>
                <li><strong>Cuisine végétalienne</strong> : Exploration culinaire sans produits animaux</li>
                <li><strong>Gastronomie moléculaire</strong> : Science et cuisine réunies</li>
            </ul>

            <h2>Les influences internationales</h2>
            <p>Les cuisines asiatiques (thaï, japonaise, coréenne) apportent de nouvelles saveurs et équilibres. La cuisine latino-américaine enrichit les palettes avec des ingrédients exotiques et des saveurs vibrantes. L'Afrique propose des découvertes authentiques et authentiques.</p>

            <h2>Innovation technologique en cuisine</h2>
            <ul>
                <li>Sous-vide : Cuisson longue à basse température</li>
                <li>Sphérification : Création de perles et capsules culinaires</li>
                <li>Azote liquide : Effets visuels et textures nouvelles</li>
                <li>Cuisine moléculaire : Déconstruction et recréation des saveurs</li>
            </ul>
        `
    },
    4: {
        title: "Hygiène et Sécurité Alimentaire",
        image: "https://via.placeholder.com/800x400?text=Sécurité+Alimentaire",
        content: `
            <p>L'hygiène et la sécurité alimentaire constituent les fondations essentielles de toute cuisine professionnelle. Elles protègent la santé des clients et garantissent la qualité des produits alimentaires. La maîtrise de ces aspects est obligatoire pour tous les professionnels.</p>

            <h2>Les principes HACCP</h2>
            <p>Le système HACCP (Hazard Analysis Critical Control Point) est une méthode systématique de prévention des risques :</p>
            <ul>
                <li>Identifier les dangers potentiels</li>
                <li>Déterminer les points critiques de contrôle</li>
                <li>Établir les mesures de maîtrise</li>
                <li>Surveiller et documenter les contrôles</li>
                <li>Corriger rapidement les écarts</li>
            </ul>

            <h2>Règles d'hygiène en cuisine</h2>
            <ul>
                <li><strong>Nettoyage des mains</strong> : Régulièrement tout au long du service</li>
                <li><strong>Séparation des aliments</strong> : Éviter la contamination croisée</li>
                <li><strong>Température de stockage</strong> : Maintenir les chaînes froides et chaudes</li>
                <li><strong>Nettoyage des surfaces</strong> : Désinfection régulière des plans de travail</li>
                <li><strong>Gestion des déchets</strong> : Élimination appropriée des résidus alimentaires</li>
            </ul>

            <h2>Conservation des aliments</h2>
            <p>La bonne conservation est vitale pour la qualité et la sécurité :</p>
            <ul>
                <li>Produits frais : Maintenir entre 0-4°C</li>
                <li>Produits surgelés : Moins de -18°C</li>
                <li>À température ambiante : Endroit sec et frais</li>
                <li>Date limite de consommation : Respecter scrupuleusement</li>
            </ul>

            <h2>Formation et certification</h2>
            <p>Tous les membre du personnel devrait suivre une formation en sécurité alimentaire. Les inspections régulières garantissent la conformité avec les normes sanitaires locales et internationales.</p>
        `
    }
};

// Function to load article content based on URL parameter
function loadArticle() {
    const urlParams = new URLSearchParams(window.location.search);
    const articleId = urlParams.get('id');

    if (articleId && articles[articleId]) {
        const article = articles[articleId];
        document.getElementById('article-title').textContent = article.title;
        document.getElementById('article-image').src = article.image;
        document.getElementById('article-image').alt = article.title;
        document.getElementById('article-content').innerHTML = article.content;
        document.title = `${article.title} - Mini Wiki Technologie`;
    } else {
        // Default to first article if no valid id
        loadArticleById(1);
    }
}

// Function to load article by id (for internal use)
function loadArticleById(id) {
    if (articles[id]) {
        const article = articles[id];
        document.getElementById('article-title').textContent = article.title;
        document.getElementById('article-image').src = article.image;
        document.getElementById('article-image').alt = article.title;
        document.getElementById('article-content').innerHTML = article.content;
        document.title = `${article.title} - Mini Wiki Technologie`;
        // Update URL without reloading
        history.pushState(null, null, `?id=${id}`);
    }
}

// Smooth scrolling for navigation
document.addEventListener('DOMContentLoaded', function() {
    // Add smooth scrolling to all links
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Load article if on article detail page
    if (document.getElementById('article-content')) {
        loadArticle();
    }
});