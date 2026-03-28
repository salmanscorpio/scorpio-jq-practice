$(document).ready(function(){

/* =====================
   Section 1: Show/Hide/Toggle/Fade/Slide
===================== */
$("#hideBtn").click(()=> $("#hideText").hide());
$("#showBtn").click(()=> $("#hideText").show());
$("#toggleBtn").click(()=> $("#toggleText").toggle());
$("#changeTextBtn").click(()=> $("#textChange").text("Scorpio changed this text!"));
$("#cssBtn").click(()=> $("#cssChange").css("color","red"));
$("#addClassBtn").click(()=> $("#addClassText").addClass("highlight"));
$("#removeClassBtn").click(()=> $("#removeClassText").removeClass("text-danger"));
$("#fadeInBtn").click(()=> $("#fadeInText").fadeIn(800));
$("#fadeOutBtn").click(()=> $("#fadeOutText").fadeOut(800));
$("#slideUpBtn").click(()=> $("#slideUpText").slideUp(800));
$("#slideDownBtn").click(()=> $("#slideDownText").slideDown(800));

/* =====================
   Section 2: Append / Prepend / Clone / Remove / Animate
===================== */
$("#appendBtn").click(()=> $("#appendList").append("<li>Scorpio's new item</li>"));
$("#prependBtn").click(()=> $("#prependList").prepend("<li>Scorpio prepended item</li>"));
$("#cloneBtn").click(()=> $("#cloneText").clone().appendTo("#examples"));
$("#removeBtn").click(()=> $("#removeText").remove());
$("#animateWidthBtn").click(()=> $("#animateWidth").animate({width:"100%"},1000));
$("#animateHeightBtn").click(()=> $("#animateHeight").animate({height:"100px"},1000));
$("#slideToggleBtn").click(()=> $("#slideToggleText").slideToggle(500));
$("#hoverText").hover(
    ()=> $("#hoverText").css("color","blue"),
    ()=> $("#hoverText").css("color","black")
);
$("#keyInput").keyup(()=> $("#keyDisplay").text("Typed by Scorpio: "+$("#keyInput").val()));
$("#mouseText").mouseenter(()=> $("#mouseText").css("background-color","yellow"))
                .mouseleave(()=> $("#mouseText").css("background-color","transparent"));

/* =====================
   Section 3: Scroll / Resize / Focus / Blur / Attr / ToggleClass
===================== */
$("#scrollBox").scroll(()=> $("#scrollMsg").text("Scorpio scrolled the box!"));
$(window).resize(()=> $("#resizeMsg").text("Window width: "+$(window).width()+"px"));
$("#focusInput").focus(()=> $("#focusInput").css("border","2px solid blue"));
$("#blurInput").blur(()=> $("#blurInput").css("border","1px solid #ced4da"));
$("#getAttrBtn").click(()=> $("#attrMsg").text($("#attrLink").attr("href")));
$("#setAttrBtn").click(()=> $("#setAttrImg").attr("src","https://via.placeholder.com/150"));
$("#toggleClassBtn").click(()=> $("#toggleClassText").toggleClass("highlight"));
$("#inputEvent").on("input",()=> $("#inputMsg").text($("#inputEvent").val()));
$("#selectInput").select(()=> alert("Scorpio selected the text!"));
$("#dblClickText").dblclick(()=> $("#dblClickText").css("color","red"));

/* =====================
   Section 4: Smooth Scroll / FadeToggle / Tooltip / Modal / Accordion / Tabs / AJAX
===================== */
// Smooth Scroll for Navbar links
$("a.nav-link[href^='#']").click(function(e){
    e.preventDefault();
    let target = $(this.hash);
    $("html, body").animate({scrollTop: target.offset().top-70}, 600);
});

// Fade Toggle
$("<p id='fadeToggleText'>Scorpio fade toggle me!</p>").appendTo("#examples");
$("<button id='fadeToggleBtn' class='btn btn-warning btn-sm mt-2'>Fade Toggle</button>").appendTo("#examples");
$("#fadeToggleBtn").click(()=> $("#fadeToggleText").fadeToggle(600));

// Tooltip (Bootstrap 5)
$("<button class='btn btn-info btn-sm mt-2' data-bs-toggle='tooltip' title='This is a tooltip!'>Hover Me</button>").appendTo("#examples");
let tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
let tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
  return new bootstrap.Tooltip(tooltipTriggerEl)
});

// Modal
let modalHTML = `<div class="modal fade" id="exampleModal" tabindex="-1">
  <div class="modal-dialog"><div class="modal-content">
  <div class="modal-header"><h5 class="modal-title">Scorpio Modal</h5>
  <button type="button" class="btn-close" data-bs-dismiss="modal"></button></div>
  <div class="modal-body">This is a modal triggered by jQuery for Scorpio!</div>
  <div class="modal-footer">
  <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
  </div></div></div></div>`;
$("body").append(modalHTML);
$("<button class='btn btn-primary btn-sm mt-2' id='modalBtn'>Open Modal</button>").appendTo("#examples");
$("#modalBtn").click(()=> new bootstrap.Modal($("#exampleModal")[0]).show());

// Accordion
let accHTML = `<div class="accordion mt-3" id="accordionExample">
  <div class="accordion-item">
    <h2 class="accordion-header" id="headingOne">
      <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne">Accordion 1</button>
    </h2>
    <div id="collapseOne" class="accordion-collapse collapse" data-bs-parent="#accordionExample">
      <div class="accordion-body">Scorpio’s accordion content 1.</div>
    </div>
  </div>
</div>`;
$("#examples").append(accHTML);

// Tabs
let tabHTML = `<ul class="nav nav-tabs mt-3" id="myTab" role="tablist">
  <li class="nav-item" role="presentation">
    <button class="nav-link active" id="home-tab" data-bs-toggle="tab" data-bs-target="#home">Home</button>
  </li>
  <li class="nav-item" role="presentation">
    <button class="nav-link" id="profile-tab" data-bs-toggle="tab" data-bs-target="#profile">Profile</button>
  </li>
</ul>
<div class="tab-content" id="myTabContent">
  <div class="tab-pane fade show active p-2" id="home">Scorpio Home Content</div>
  <div class="tab-pane fade p-2" id="profile">Scorpio Profile Content</div>
</div>`;
$("#examples").append(tabHTML);

// AJAX Load Example
$("<button id='loadBtn' class='btn btn-success btn-sm mt-2'>Load Content</button><div id='loadArea'></div>").appendTo("#examples");
$("#loadBtn").click(()=> $("#loadArea").load("https://jsonplaceholder.typicode.com/posts/1"));

/* =====================
   Section 5: Scroll Top / Slide Left-Right / Filter List / Dynamic Table / Animations
===================== */
// Scroll to top
$("<button id='scrollTopBtn' class='btn btn-secondary btn-sm mt-2'>Scroll Top</button>").appendTo("#examples");
$("#scrollTopBtn").click(()=> $("html, body").animate({scrollTop:0},600));

// Slide Left/Right
$("<div id='slideLR' class='bg-info text-white p-2 mt-2' style='width:200px;'>Slide Left/Right</div>").appendTo("#examples");
$("<button id='slideLRBtn' class='btn btn-primary btn-sm mt-2'>Slide Left/Right</button>").appendTo("#examples");
let toggleLeft = true;
$("#slideLRBtn").click(()=>{
    $("#slideLR").animate({marginLeft: toggleLeft ? "200px" : "0px"},400);
    toggleLeft = !toggleLeft;
});

// Filter list
$("<input id='filterInput' class='form-control mt-2' placeholder='Filter Scorpio List'>").appendTo("#examples");
$("<ul id='filterList'><li>Apple</li><li>Banana</li><li>Orange</li><li>Mango</li></ul>").appendTo("#examples");
$("#filterInput").on("keyup", function(){
    let val = $(this).val().toLowerCase();
    $("#filterList li").filter(function(){
        $(this).toggle($(this).text().toLowerCase().indexOf(val) > -1)
    });
});

// Dynamic Table
$("<table id='dynamicTable' class='table table-bordered mt-2'><tr><th>Name</th><th>Age</th></tr></table>").appendTo("#examples");
$("<button class='btn btn-info btn-sm mt-2' id='addRowBtn'>Add Row</button>").appendTo("#examples");
$("#addRowBtn").click(()=> $("#dynamicTable").append("<tr><td>Scorpio</td><td>26</td></tr>"));

// Extra Fade Toggle
$("<p id='fadeToggleExtra'>Scorpio extra fade toggle!</p>").appendTo("#examples");
$("<button id='fadeToggleExtraBtn' class='btn btn-warning btn-sm'>Fade Toggle Extra</button>").appendTo("#examples");
$("#fadeToggleExtraBtn").click(()=> $("#fadeToggleExtra").fadeToggle());

// Animate Color / Opacity
$("<div id='animateColor' class='p-2 mt-2 bg-success text-white'>Scorpio Animate Me</div>").appendTo("#examples");
$("#animateColor").click(function(){
    $(this).animate({opacity:0.5},300).animate({opacity:1},300);
});

// Key combination
$(document).keydown(function(e){
    if(e.ctrlKey && e.key==='b'){
        alert("Scorpio pressed Ctrl+B!");
    }
});

// CSS Animation Hover
$("<div id='cssAnim' class='p-2 mt-2 bg-primary text-white'>Scorpio CSS Hover</div>").appendTo("#examples");
$("#cssAnim").hover(
    function(){ $(this).css("transform","scale(1.2)") },
    function(){ $(this).css("transform","scale(1)") }
);

/* =====================
   Section 6: Contact Form Validation
===================== */
$("#contactForm").submit(function(e){
    e.preventDefault();
    let name = $("#name").val();
    let email = $("#email").val();
    let message = $("#message").val();
    if(name && email && message){
        $("#formMsg").text("Message sent successfully!").css("color","green");
        $(this)[0].reset();
    } else {
        $("#formMsg").text("Please fill all fields").css("color","red");
    }
});

});