// ── Global Component: blog-post ─────────────────────────────────────
Vue.component('blog-post', {
    props: ['post'],
    data: function () {
        return {
            showInfo: false
        };
    },
    template: `
        <div class="post-card">
            <div class="post-header">
                <img
                    class="profile-img"
                    :src="post.profileImg"
                    :alt="post.author"
                    @click="openInfo"
                >
                <span>
                    <span class="author">{{ post.author }}</span> —
                    <span class="date">{{ post.date }}</span>
                    <span class="reply">REPLY</span>
                </span>
            </div>
            <p>{{ post.content }}</p>

            <!-- Floating info box -->
            <div class="info-box" v-if="showInfo">
                <button class="x-btn" @click="closeInfo">&#x2715;</button>
                <h3>{{ post.author }}</h3>
                <div class="foodie-level"><strong>Foodie Level:</strong> {{ post.foodieLevel }}</div>
                <div class="bio-label">Bio:</div>
                <p>{{ post.bio }}</p>
                <button class="close-btn" @click="closeInfo">Close</button>
            </div>
        </div>
    `,
    methods: {
        openInfo: function () {
            this.showInfo = true;
        },
        closeInfo: function () {
            this.showInfo = false;
        }
    }
});

// ── Vue Instance ─────────────────────────────────────────────────────
new Vue({
    el: '#app',

    // ── Local Component: blog-nav ─────────────────────────────────
    components: {
        'blog-nav': {
            data: function () {
                return {
                    navItems: ['Home', 'Recipes', 'Lifestyles', 'Videos', 'About']
                };
            },
            template: `
                <nav class="navbar navbar-expand-lg navbar-dark">
                    <a class="navbar-brand" href="#">Food Blog</a>
                    <button class="navbar-toggler" type="button"
                        data-toggle="collapse" data-target="#navMenu">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="navMenu">
                        <ul class="navbar-nav ml-auto">
                            <li class="nav-item" v-for="item in navItems" :key="item">
                                <a class="nav-link" href="#">{{ item }}</a>
                            </li>
                        </ul>
                    </div>
                </nav>
            `
        }
    },

    data: {
        blogTitle: 'Food Blog',
        sectionTitle: 'Comments',
        photo: {
            src: 'images/chili.jpg',
            alt: 'White Chicken Chili'
        },
        posts: [
            {
                author: 'Brianna',
                date: 'February 18, 2021 @ 3:30 pm',
                profileImg: 'images/profile.png',
                foodieLevel: 'Novice',
                bio: 'Food enthusiast. Love to cook and experiment. Into only organic, fat free, sugar free stuffs!',
                content: "Was amazing! My Walmart didn't have coriander in stock and didn't have ground cumin. I used serrano instead of jalapeño. It was just like my favorite tortilla soup from BJs. I am sending this recipe to my family. I want everyone to try it!"
            },
            {
                author: 'LINH',
                date: 'February 15, 2021 @ 9:46 am',
                profileImg: 'images/profile.png',
                foodieLevel: 'Newcomer',
                bio: 'Love food! Grew up with meat and potatoes. Recently venture outside my comfort zone. Loving everything I have been eating so far. Thai is my favorite at this time.',
                content: "I just made this soup today and it's so tasty! didn't have corn at home but still turned out very good. It's a winner! I made beef chili for my parents; but since my dad has gout he can't eat beef; this white chicken chili is perfect for him. Thank you Lisa!"
            },
            {
                author: 'CATHERINE LEONARDO',
                date: 'February 13, 2021 @ 12:58 pm',
                profileImg: 'images/profile.png',
                foodieLevel: 'Mentor',
                bio: "I have to say I never was the adventurous type until 2 years ago. My boyfriend, who is of Japanese background, exposed me to other cultural food and I have never look back since!",
                content: "I LOVE this White Chicken Chili! You are right, it is satiating meal—delicious with toasted bread. Refreshingly different taste than any chicken chili I've made in the past. I made it exactly as written and added some chopped zucchini, carrots, and celery. Instead of shredding the chicken, I chopped it into small pieces. It freezes very well. Will be an all-time favorite, for sure."
            },
            {
                author: 'KALI',
                date: 'February 13, 2021 @ 11:31 am',
                profileImg: 'images/profile.png',
                foodieLevel: 'Novice',
                bio: "Food is my passion. So is cooking. I love to experiment and try new things. I have to admit I'm a food whore! Invite me over for dinner and I'll be there!",
                content: "This recipe is dynamite! My partner usually won't eat beans but he finished the whole pot (darn was hoping to have some for leftovers haha). This is crowd-pleaser that I am going to add to my regular recipe rotation. Thanks so much, Lisa!"
            }
        ]
    }
});
