const reelsData = [
    {
        username: "dubeezzz",
        profilePic: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe",
        caption: "Chilling vibes today, everything feels calm and peaceful.",
        isLiked: false,
        isShared: false,
        likeCount: 123,
        commentCount: 17,
        shareCount: 23,
        reel: "https://samplelib.com/lib/preview/mp4/sample-5s.mp4"
    },
    {
        username: "tech_savage",
        profilePic: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
        caption: "My Cat is looking for some fish, she's hungry!",
        isLiked: true,
        isShared: false,
        likeCount: 230,
        commentCount: 44,
        shareCount: 11,
        reel: "vdo1.mp4"
    },
    {
        username: "urban_sun",
        profilePic: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
        caption: "Golden hour in the city hits different every time.",
        isLiked: false,
        isShared: false,
        likeCount: 542,
        commentCount: 60,
        shareCount: 37,
        reel: "vdo2.mp4"
    },
    {
        username: "nature_hacker",
        profilePic: "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7",
        caption: "You know what? coffee feels like therapy.",
        isLiked: true,
        isShared: true,
        likeCount: 871,
        commentCount: 102,
        shareCount: 80,
        reel: "vdo3.mp4"
    },
    {
        username: "fit_rider",
        profilePic: "https://images.unsplash.com/photo-1524503033411-c9566986fc8f",
        caption: "Morning workout done, time to crush the rest of the day.",
        isLiked: false,
        isShared: false,
        likeCount: 312,
        commentCount: 20,
        shareCount: 15,
        reel: "https://www.pexels.com/download/video/10506829/"
    },
    {
        username: "coffeeholic",
        profilePic: "https://images.unsplash.com/photo-1564564321837-a57b7070ac4f",
        caption: "Fresh brew, cold morning, perfect start to everything.",
        isLiked: true,
        isShared: false,
        likeCount: 445,
        commentCount: 32,
        shareCount: 19,
        reel: "https://www.pexels.com/download/video/5866001/"
    },
    {
        username: "vibequeen",
        profilePic: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
        caption: "Aesthetic vibes only, the whole room feels magical today.",
        isLiked: false,
        isShared: true,
        likeCount: 920,
        commentCount: 150,
        shareCount: 70,
        reel: "https://www.pexels.com/download/video/7677194/"
    },
    {
        username: "gamer_boi",
        profilePic: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde",
        caption: "Hit the craziest clutch shot ever, still shaking lol.",
        isLiked: true,
        isShared: false,
        likeCount: 678,
        commentCount: 94,
        shareCount: 31,
        reel: "https://www.pexels.com/download/video/30301758/"
    },
    {
        username: "chefmaster",
        profilePic: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39",
        caption: "Trying a new recipe today and it turned out amazing!",
        isLiked: false,
        isShared: false,
        likeCount: 301,
        commentCount: 29,
        shareCount: 9,
        reel: "https://www.pexels.com/download/video/7572181/"
    },
    {
        username: "wanderlust",
        profilePic: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
        caption: "Traveling makes my heart feel lighter every single time.",
        isLiked: true,
        isShared: true,
        likeCount: 1022,
        commentCount: 187,
        shareCount: 120,
        reel: "https://www.pexels.com/download/video/5045610/"
    }
];

var allreels = document.querySelector('.all-reels')

function adddata() {

    let sum = ''

    reelsData.forEach(function (elem, idx) {
        sum = sum + `<div class="reels">
                <video autoplay muted loop src=${elem.reel}></video>
                <div id="bottom">
                    <div id="info">
                    <img src=${elem.profilePic} alt="">
                    <h2>${elem.username}</h2>
                    <button class="follow-btn">Follow</button>

                    </div>
                    <p>${elem.caption}</p>
                </div>
            <div class="side">
                <h4><i id="${idx}" class="${elem.isLiked ? "ri-heart-3-fill" : "ri-heart-3-line"}"></i>
                <br>${elem.likeCount}</h4>
                <h4><i class="ri-chat-3-line"></i><br>${elem.commentCount}</h4>
                <h4><i class="ri-send-plane-line"></i><br>${elem.shareCount}</h4>
                <h4><i class="ri-more-2-fill"></i></h4>
            </div>
            </div>`



    })

    allreels.innerHTML = sum

}

adddata();

allreels.addEventListener('click', function (dets) {

    if (dets.target.classList.contains("ri-heart-3-line") ||
        dets.target.classList.contains("ri-heart-3-fill")) {

        let index = dets.target.id;


        reelsData[index].isLiked = !reelsData[index].isLiked;

        if (reelsData[index].isLiked) {
            reelsData[index].likeCount++;
        } else {
            reelsData[index].likeCount--;
        }
        adddata();
        
    }

     if (dets.target.classList.contains("follow-btn")) {

        if (dets.target.innerHTML === "Follow") {
            dets.target.innerHTML = "Unfollow";
        } else {
            dets.target.innerHTML = "Follow";
        }

    }

    
});


