document.addEventListener("DOMContentLoaded", function() {
    const width = 600;
    const height = 600;      
    const svg = d3.select("svg")
       .attr("width", width)
	   .attr("height", height) ;

    let pict = drawSmile(svg);

    pict.attr("transform", "translate(200, 200)");

    let pict1 = drawSmile(svg); 
    pict1.attr("transform", `translate(400, 400) scale(1.5, 1.5) rotate(180)`);

    const form = document.getElementById("setting");
    const button = document.getElementById("drawBtn");
    const clearBtn = document.getElementById("clearBtn");
    const animateBtn = document.getElementById("animateBtn");

    button.addEventListener("click", function() {
        draw(form);
    });

    clearBtn.addEventListener("click", function () {
        svg.selectAll("*").remove();
    });

    animateBtn.addEventListener("click", function () {
        runAnimation(form);
    });

    // --------------------------------------------------------------------------------------------------------

    const animElements = document.querySelectorAll(".anim-only");
    animElements.forEach(el => el.style.display = "none");

    const useAnimationCheckbox = document.getElementById("useAnimation");
    const useAnimationWayCheckbox = document.getElementById("useAnimationWay");

    const animPick1 = document.getElementById("anim-pick1");
    const animPick2 = document.getElementById("anim-pick2");

    const scale = document.getElementById("scale");
    const rotation = document.getElementById("rotation");

    useAnimationCheckbox.addEventListener("change", () => {
        const animElements = document.querySelectorAll(".anim-only");

        animElements.forEach(el => {
            el.style.display = useAnimationCheckbox.checked ? "inline-block" : "none";
        });

        if (useAnimationCheckbox.checked) {
            button.style.display = "none";
            animPick2.style.display = "none";
            animPick1.style.display = "inline-block";
            useAnimationWayCheckbox.checked = false;
        } else {
            button.style.display = "inline-block";
            animPick2.style.display = "none";
            animPick1.style.display = "inline-block";
        }

    });

    useAnimationWayCheckbox.addEventListener("change", () => {
        if (useAnimationWayCheckbox.checked) {
            animPick1.style.display = "none";
            animPick2.style.display = "inline-block";
            scale.style.display = "none";
            rotation.style.display = "none";
        } else {
            animPick2.style.display = "none";
            animPick1.style.display = "inline-block";
            scale.style.display = "inline-block";
            rotation.style.display = "inline-block";
        }

    });
})

const draw = (dataForm) => {
    const svg = d3.select("svg");

    const x = Number(dataForm.cx.value);
    const y = Number(dataForm.cy.value);
    const sx = Number(dataForm.sx.value);
    const sy = Number(dataForm.sy.value);
    const angle = Number(dataForm.angle.value);

    let pict = drawSmile(svg);

    pict.attr(
        "transform",
        `translate(${x}, ${y}) scale(${sx}, ${sy}) rotate(${angle})`
    );
};

const runAnimation = (dataForm) => {
	const svg = d3.select("svg")
    let pict = drawSmile(svg);
    const easeType = dataForm.ease_type.value;
    let easeFunc;

    switch (easeType) {
        case "linear":
            easeFunc = d3.easeLinear;
            break;
        case "elastic":
            easeFunc = d3.easeElastic;
            break;
        case "bounce":
            easeFunc = d3.easeBounce;
            break;
    }

    if (!dataForm.useAnimationWay.checked) {
        pict.attr("transform", `translate(${dataForm.cx.value}, ${dataForm.cy.value}) scale(${dataForm.sx.value}, ${dataForm.sy.value}) rotate(${dataForm.angle.value})`)
        .transition()
        .duration(6000)
        .ease(easeFunc)
        .attr("transform", `translate(${dataForm.cx_finish.value}, ${dataForm.cy_finish.value}) scale(${dataForm.sx_finish.value}, ${dataForm.sy_finish.value}) rotate(${dataForm.angle_finish.value})`);
    } else{
        // если выбрано перемещение вдоль пути
        let path = drawPath(dataForm.type_path.value);

        pict.transition()
            .ease(easeFunc)
            .duration(6000)
            .attrTween("transform", translateAlong(path.node()));
    }
}