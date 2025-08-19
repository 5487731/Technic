

const newsData = {
    science: {
        heading: "<b>Voltage News</b>",
        title: "Voltage's new DNA-based nanobots, and how they work (for the simple man)",
        date: "2 months ago",
        description: "Voltage recently announced their new nanobots <br> made from your DNA and people are concerned <br> about the legitimacy and safety of this technology.",
        image: "Image/clinic.png",
        onClick: () => openDNA()
    },
    politics: {
        heading: "<b>History in the making</b>",
        title: "Government Silent as Protests Mount Against Voltage's Malfunctioning Nanobots",
        date: "1 week ago",
        description: "Are our bodies just battlegrounds for corporate agendas?",
        image: "Image/Law.jpeg",
        onClick: () => openError()
    },
    business: {
        heading: "<b>Stocks</b>",
        title: "Voltage Falters: Stock Dips Amid Nanobot Malfunction Fallout ",
        date: "3 days ago",
        description: "The future of biotech meets the reality of bad press.",
        image: "Image/Stock.jpeg",
        onClick: () => openError()
    },
    lifestyle: {
        heading: "<b>Opinion Piece</b>",
        title: "My Journey With Voltage",
        date: "Today",
        description: "You don't have to believe the hype. Just feel the difference.",
        image: "Image/Life.jpg",
        onClick: () => openError()
    },
    culture: {
        heading: "<b>Cultural Spotlight</b>",
        title: "Nanobots in art: The rise of bio-cyber creativity",
        date: "5 days ago",
        description: "Artists are experimenting with nanotechnology to create <br> living, evolving pieces that challenge traditional art boundaries.",
        image: "Image/Nano.webp",
        onClick: () => openError()
    }
};

function updateNews(category) {

    document.getElementById("news-heading").innerHTML = newsData[category].heading;
    document.getElementById("news-title").innerHTML = newsData[category].title;
    document.getElementById("description").innerText = newsData[category].date;
    document.getElementById("description2").innerHTML = newsData[category].description;
    document.getElementById("news-image").src = newsData[category].image;
    document.getElementById("news-title").onclick = newsData[category].onClick;
}


function toggle1() {
        
    document.getElementsByClassName('orange')[0].style.display = 'none';
    document.getElementsByClassName('blue')[0].style.display = 'none';
    document.getElementsByClassName('green')[0].style.display = 'none';
    document.getElementsByClassName('yellow')[0].style.display = 'none';

    document.getElementsByClassName('light1')[0].style.display = 'none';
    document.getElementsByClassName('light2')[0].style.display = 'none';
    document.getElementsByClassName('light3')[0].style.display = 'none';
    document.getElementsByClassName('light4')[0].style.display = 'none';


    document.getElementsByClassName('purple')[0].style.display = 'block';

    updateNews("science")

}

function toggle2() {
    
    document.getElementsByClassName('purple')[0].style.display = 'none';
    document.getElementsByClassName('blue')[0].style.display = 'none';
    document.getElementsByClassName('green')[0].style.display = 'none';
    document.getElementsByClassName('yellow')[0].style.display = 'none';

    document.getElementsByClassName('light2')[0].style.display = 'none';
    document.getElementsByClassName('light3')[0].style.display = 'none';
    document.getElementsByClassName('light4')[0].style.display = 'none';


    document.getElementsByClassName('orange')[0].style.display = 'block';
    document.getElementsByClassName('light1')[0].style.display = 'block';

    updateNews("politics")

}

function toggle3() {
    
    document.getElementsByClassName('orange')[0].style.display = 'none';
    document.getElementsByClassName('purple')[0].style.display = 'none';
    document.getElementsByClassName('green')[0].style.display = 'none';
    document.getElementsByClassName('yellow')[0].style.display = 'none';

    document.getElementsByClassName('light3')[0].style.display = 'none';
    document.getElementsByClassName('light4')[0].style.display = 'none';


    document.getElementsByClassName('blue')[0].style.display = 'block';

    document.getElementsByClassName('light1')[0].style.display = 'block';
    document.getElementsByClassName('light2')[0].style.display = 'block';

    updateNews("business")

}

function toggle4() {
    
    document.getElementsByClassName('purple')[0].style.display = 'none';
    document.getElementsByClassName('orange')[0].style.display = 'none';
    document.getElementsByClassName('blue')[0].style.display = 'none';
    document.getElementsByClassName('yellow')[0].style.display = 'none';

    document.getElementsByClassName('light4')[0].style.display = 'none';

    document.getElementsByClassName('green')[0].style.display = 'block';

    document.getElementsByClassName('light1')[0].style.display = 'block';
    document.getElementsByClassName('light2')[0].style.display = 'block';
    document.getElementsByClassName('light3')[0].style.display = 'block';

    updateNews("lifestyle")

}

function toggle5() {
    
    document.getElementsByClassName('purple')[0].style.display = 'none';
    document.getElementsByClassName('orange')[0].style.display = 'none';
    document.getElementsByClassName('blue')[0].style.display = 'none';
    document.getElementsByClassName('green')[0].style.display = 'none';


    document.getElementsByClassName('yellow')[0].style.display = 'block';
    document.getElementsByClassName('light1')[0].style.display = 'block';
    document.getElementsByClassName('light2')[0].style.display = 'block';
    document.getElementsByClassName('light3')[0].style.display = 'block';
    document.getElementsByClassName('light4')[0].style.display = 'block';

    updateNews("culture")

}

function openHome() {

    window.open("index.html");
}

function openLottery() {
 
    window.open("lottery.html");

}

function openVoltage() {

    window.open("voltage.html");
}

function openUTech() {

    window.open("u-tech.html");
}

function openProtest() {

    window.open("protest.html");
}

function openPress() {

    window.open("press.html");
}

function openDNA() {

    window.open("DNA.html");
}

function openError() {

    window.open("error.html");
}

function SwitchC() {

    document.getElementById('support2A').style.display = 'none';
    document.getElementById('support3A').style.display = 'none';
    document.getElementById('support2B').style.display = 'block';
    document.getElementById('support3B').style.display = 'block';

}

function Switch10() {

    document.getElementById('support2A').style.display = 'block';
    document.getElementById('support3A').style.display = 'block';
    document.getElementById('support2B').style.display = 'none';
    document.getElementById('support3B').style.display = 'none';

}

function Continue() {
 
    window.open("error.html");

}

function Off() {

    document.getElementById('button').style.display = 'none';
    document.getElementById('Loading').style.display = 'block';

}

function Check() {

    document.getElementById('Yes').style.display = 'block';
    document.getElementById('button').style.display = 'none';
    document.getElementById('Loading').style.display = 'none';

}

function Error() {

    document.getElementsByClassName('Warning').style.display = 'block';

    setTimeout(function() {
        window.location.href = "index.html";
    }, 10000);

    setTimeout(() => {
        document.body.classList.remove('flash');
    }, 2000);


}

function startErrorSequence() {
    
    document.body.classList.add('flash-bg');

    
    var warning = document.getElementsByClassName('Warning')[0];
    if (warning) warning.style.display = 'block';

    
    var redirectMsg = document.getElementsByClassName('redirect-msg')[0];
    
    setTimeout(function() {
    
        if (redirectMsg) redirectMsg.style.display = 'block';
    }, 1000);

    
    setTimeout(function() {
    
        document.body.classList.remove('flash-bg');
    
        window.location.href = "index.html";
    }, 4000);
}

