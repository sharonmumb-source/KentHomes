const counters = document.querySelectorAll(".counter");

const speed = 200;

counters.forEach(counter => {

    const updateCount = () => {

        const target = +counter.innerText;

        const count = +counter.getAttribute("data-count") || 0;

        const increment = target / speed;

        if(count < target){

            counter.setAttribute("data-count", Math.ceil(count + increment));

            counter.innerText = Math.ceil(count + increment);

            setTimeout(updateCount,8);

        }else{

            counter.innerText = target + "+";

        }

    }

    updateCount();

});