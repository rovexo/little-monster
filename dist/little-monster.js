/*! Little Monster 1.0.0 | MIT | https://github.com/rovexo/little-monster */
(() => {
  // src/monster.css
  var monster_default = `.monster-layer{position:absolute;z-index:25;top:0;left:0;width:100%;overflow:clip;pointer-events:none}
.monster{position:absolute;top:0;left:0;width:0;height:0;transform-origin:0 0;will-change:transform}
.monster[hidden]{display:none}
.monster svg{position:absolute;left:-28px;top:-54px;overflow:visible;pointer-events:auto;cursor:grab;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;filter:drop-shadow(0 1px 0 rgba(255,255,255,.35))}
.monster{z-index:3}.monster:is([data-state=held],[data-state=grip],[data-state=tug]){z-index:4}.monster[data-state=held] svg{cursor:grabbing}
.monster g,.monster path{transform-box:view-box}
.m-all{transform:scaleX(var(--face,1));transform-origin:32px 62px}
.m-body{transform-origin:32px 56px}
.m-fur{fill:#5B6CF6}.m-belly{fill:#BFC8FF}.m-horn{fill:#FFC95C}
.m-leg path,.m-arm path{fill:none;stroke:#4354DB;stroke-width:5;stroke-linecap:round}.m-leg ellipse,.m-arm circle{fill:#4354DB}
.m-leg{transform-origin:32px 46px}.m-arm-a{transform-origin:14px 36px}.m-arm-b{transform-origin:50px 36px}
.m-white{fill:#FFF}.m-pupils{fill:#12161C;transition:transform .25s}.m-spark{fill:#FFF}
.m-lids{fill:#4354DB;transform:scaleY(0);transform-origin:32px 17px}
.m-gaze{transform:translate(calc(var(--gx,0)*1px),calc(var(--gy,0)*1px));transition:transform .18s ease-out}
.m-brows{fill:none;stroke:#12161C;stroke-width:3.2;stroke-linecap:round;opacity:0}
.m-smile,.m-grim{fill:none;stroke:#12161C;stroke-width:2;stroke-linecap:round}.m-tooth{fill:#FFF}
.m-shout{fill:#12161C}.m-shout,.m-grim,.m-sweat,.m-dust{opacity:0}
.m-shut{fill:none;stroke:#12161C;stroke-width:2.4;stroke-linecap:round;opacity:0}
.m-sweat{fill:#7CC4FF}.m-dust{fill:#A9AFB8}
@keyframes m-blink{0%,94%,100%{transform:scaleY(0)}96.5%,97.5%{transform:scaleY(1.9)}}

.monster:is([data-state=stomp],[data-state=flee]){--cycle:.4s}
.monster:is([data-state=walk],[data-state=stomp],[data-state=flee]) .m-leg-a{animation:m-step var(--cycle,.56s) linear infinite}
.monster:is([data-state=walk],[data-state=stomp],[data-state=flee]) .m-leg-b{animation:m-step var(--cycle,.56s) linear calc(var(--cycle,.56s) / -2) infinite}
.monster:is([data-state=walk],[data-state=stomp],[data-state=flee]) .m-body{animation:m-gait var(--cycle,.56s) ease-in-out infinite}
.monster:is([data-state=walk],[data-state=stomp],[data-state=flee]) .m-arm-a{animation:m-arms var(--cycle,.56s) ease-in-out calc(var(--cycle,.56s) / -2) infinite}
.monster:is([data-state=walk],[data-state=stomp],[data-state=flee]) .m-arm-b{animation:m-arms var(--cycle,.56s) ease-in-out infinite}
@keyframes m-gait{0%,50%,100%{transform:translateY(1.2px) rotate(-1deg)}25%{transform:translateY(-1.6px) rotate(.6deg)}75%{transform:translateY(-1.6px) rotate(-.6deg) translateX(.4px)}}
@keyframes m-arms{0%,100%{transform:rotate(-16deg)}50%{transform:rotate(18deg)}}
.monster:is([data-state=walk],[data-state=stomp],[data-state=flee]) .m-pupils{transform:translateX(1.5px)}
@keyframes m-step{0%{transform:translateX(5px) rotate(-5deg)}8%{transform:translateX(4.3px)}58%{transform:translateX(-5px)}66%{transform:translate(-4.4px,-1.8px) rotate(9deg)}82%{transform:translate(.8px,-4.2px) rotate(3deg)}94%{transform:translate(4.6px,-.8px) rotate(-6deg)}100%{transform:translateX(5px) rotate(-5deg)}}
@keyframes m-bob{from{transform:translateY(1px) rotate(-1.5deg)}to{transform:translateY(-1.5px) rotate(1.5deg)}}
@keyframes m-swing{from{transform:rotate(-14deg)}to{transform:rotate(16deg)}}

.monster[data-state=look] .m-pupils{animation:m-look 2s ease-in-out infinite}
.monster[data-state=look] .m-body{animation:m-breathe 1s ease-in-out infinite alternate}
@keyframes m-look{0%,100%{transform:translateX(-3px)}40%,60%{transform:translate(2.5px,-2px)}}
@keyframes m-breathe{to{transform:scale(1.02,.97)}}
.monster[data-state=wave] .m-arm-b{animation:m-wave .28s ease-in-out infinite alternate}
.monster[data-state=wave] .m-body{animation:m-breathe .56s ease-in-out infinite alternate}
@keyframes m-wave{from{transform:rotate(-118deg)}to{transform:rotate(-152deg)}}
.monster:is([data-state=game],[data-state=read],[data-state=nap],[data-state=drowsy]) .m-all{transform:scaleX(var(--face,1)) translateY(9px)}
.monster:is([data-state=game],[data-state=read],[data-state=drowsy],[data-state=wake],[data-state=look],[data-state|=stow]) .m-all{transition:transform .4s ease-in-out}
.monster:is([data-state=game],[data-state=read],[data-state=nap]) .m-leg-a{animation:m-kick .9s ease-in-out infinite alternate}
.monster:is([data-state=game],[data-state=read],[data-state=nap]) .m-leg-b{animation:m-kick .9s ease-in-out infinite alternate-reverse}
.monster:is([data-state=game],[data-state=read],[data-state=nap]) .m-body{animation:m-sway 1.8s ease-in-out infinite alternate}
.monster:is([data-state=game],[data-state=read]) .m-arm-a{transform:rotate(-52deg)}.monster:is([data-state=game],[data-state=read]) .m-arm-b{opacity:0}
.m-prop,.m-zzz{opacity:0}.m-prop{transition:opacity .35s}.m-prop [class^=m-thumb]{fill:#4354DB}.m-screen{fill:#7CF5D0}
.monster[data-state=game] .m-gadget,.monster[data-state=read] .m-book{opacity:1}
.monster[data-state=game] .m-screen{animation:m-screen 1.1s steps(1) infinite}
.monster[data-state=game] .m-thumb-a{animation:m-thumb .23s ease-in-out infinite alternate}.monster[data-state=game] .m-thumb-b{animation:m-thumb .17s ease-in-out infinite alternate-reverse}
.monster[data-state=game] .m-pupils{animation:m-play 1.7s ease-in-out infinite}
.monster[data-state=game] .m-body{animation:m-excited 2.6s ease-in-out infinite}
.monster[data-state=read] .m-pupils{animation:m-lines 1.5s linear infinite}
.monster[data-state=read] .m-page{animation:m-page 4.5s ease-in-out infinite;transform-origin:32px 43px}
@keyframes m-screen{0%{fill:#7CF5D0}25%{fill:#7CC4FF}45%{fill:#FFC95C}60%{fill:#7CF5D0}80%{fill:#FF9ECF}}
@keyframes m-thumb{from{transform:translate(1px,1px)}to{transform:translate(2.2px,-3px)}}
@keyframes m-play{0%,100%{transform:translate(-1.5px,4px)}50%{transform:translate(1.5px,3.5px)}}
@keyframes m-excited{0%,55%,100%{transform:rotate(-2deg)}25%{transform:rotate(3deg)}65%,75%{transform:translateY(-3px) rotate(-4deg)}70%,80%{transform:rotate(4deg)}}
@keyframes m-lines{0%{transform:translate(-2px,3.5px)}85%{transform:translate(2px,3.5px)}100%{transform:translate(-2px,3.5px)}}
@keyframes m-page{0%,72%{opacity:0;transform:scaleX(1)}74%{opacity:1;transform:scaleX(1)}92%{opacity:1;transform:scaleX(-1)}94%,100%{opacity:0;transform:scaleX(-1)}}
.m-page{opacity:0}
.monster:is([data-state=nap],[data-state=crash]) :is(.m-eyes,.m-lids){opacity:0}.monster:is([data-state=nap],[data-state=crash]) .m-shut{opacity:1}
.monster[data-state=nap] .m-leg{animation:none}
.m-flat{fill:none;stroke:#12161C;stroke-width:2;stroke-linecap:round;opacity:0}
.monster[data-state=bored] :is(.m-tooth,.m-smile){opacity:0}.monster[data-state=bored] .m-flat{opacity:1}
.monster[data-state=bored] .m-body{animation:m-sigh 3s ease-in-out both}
.monster[data-state=bored] .m-lids{animation:m-bored-lids 3s ease-in-out both}
.monster[data-state=bored] .m-pupils{animation:m-roll 3s ease-in-out both}
.monster[data-state=bored] .m-leg-b{animation:m-tap .26s ease-in-out .3s 7 alternate both}
@keyframes m-sigh{0%{transform:none}14%{transform:scale(.97,1.04)}32%,78%{transform:translateY(2px) scale(1.05,.94) rotate(-3deg)}100%{transform:none}}
@keyframes m-bored-lids{0%{transform:scaleY(0)}15%,80%{transform:scaleY(.95)}92%,100%{transform:scaleY(0)}}
@keyframes m-roll{0%{transform:none}20%,34%{transform:translate(-3px,2.5px)}50%,64%{transform:translate(3px,2.5px)}78%{transform:translate(1px,2.5px)}92%,100%{transform:translate(2px,-2.5px)}}
.monster:is([data-state|=fetch],[data-state|=stow]) .m-lids{animation:none}
.monster[data-state|=fetch] .m-body{animation:m-reach 1.3s ease-in-out both}.monster[data-state|=stow] .m-body{animation:m-reach .9s ease-in-out both reverse}
.monster[data-state|=fetch] .m-arm-a{animation:m-behind 1.3s ease-in-out both}.monster[data-state|=stow] .m-arm-a{animation:m-behind .9s ease-in-out both reverse}
.monster[data-state|=fetch] .m-arm-b{animation:m-eyes-off 1.3s linear both}.monster[data-state|=stow] .m-arm-b{animation:m-eyes-off .9s linear both reverse}
.monster[data-state|=fetch] .m-pupils{animation:m-glance 1.3s ease-in-out both}.monster[data-state|=stow] .m-pupils{animation:m-glance .9s ease-in-out both reverse}
.monster[data-state=fetch-game] .m-gadget,.monster[data-state=fetch-read] .m-book{animation:m-out 1.3s ease-in-out both;transform-origin:32px 48px}
.monster[data-state=stow-game] .m-gadget,.monster[data-state=stow-read] .m-book{animation:m-out .9s ease-in-out both reverse;transform-origin:32px 48px}
@keyframes m-reach{0%{transform:none}25%,45%{transform:rotate(7deg)}70%{transform:rotate(-4deg) translateY(-1px)}100%{transform:none}}
@keyframes m-behind{0%{transform:none}25%,42%{transform:rotate(-34deg)}62%{transform:rotate(34deg)}100%{transform:rotate(-52deg)}}
@keyframes m-glance{0%,100%{transform:translateY(3px)}22%,60%{transform:translate(-3.5px,2px)}}
@keyframes m-out{0%,42%{opacity:0;transform:translate(-22px,-1px) rotate(-70deg) scale(.1)}46%{opacity:1}64%{opacity:1;transform:translate(-31px,-7px) rotate(-38deg) scale(.75)}100%{opacity:1;transform:none}}
.monster:is([data-state=yawn],[data-state=drowsy],[data-state=wake]) .m-tooth,.monster:is([data-state=yawn],[data-state=wake]) .m-smile{opacity:0}
.monster[data-state=yawn] .m-body{animation:m-yawn 2s ease-in-out both}
.monster[data-state=yawn] .m-shout{opacity:1;animation:m-gape 2s ease-in-out both;transform-origin:32px 37px}
.monster[data-state=yawn] .m-lids{animation:m-yawn-lids 2s ease-in-out both}
.monster[data-state=yawn] .m-arm-b{animation:m-yawn-arm 2s ease-in-out both}
@keyframes m-yawn{0%{transform:none}45%,65%{transform:rotate(-6deg) scale(.96,1.07)}100%{transform:none}}
@keyframes m-gape{0%,100%{transform:scale(.4,.2)}45%,65%{transform:scale(1.7,1.5)}}
@keyframes m-yawn-lids{0%{transform:scaleY(0)}45%,65%{transform:scaleY(1.15)}100%{transform:scaleY(.55)}}
@keyframes m-yawn-arm{0%,100%{transform:none}45%,65%{transform:rotate(-135deg)}}
.monster[data-state=drowsy] .m-body{animation:m-nod 4.6s ease-in-out both}
.monster[data-state=drowsy] .m-lids{animation:m-heavy 4.6s ease-in-out both}
.monster[data-state=drowsy] .m-eyes{animation:m-eyes-off 4.6s linear both}
.monster[data-state=drowsy] .m-shut{animation:m-eyes-on 4.6s linear both}
.monster[data-state=drowsy] .m-smile{animation:m-eyes-off 4.6s linear both}
.monster[data-state=drowsy] .m-pupils{transform:translateY(3px)}
@keyframes m-nod{0%{transform:none}28%{transform:rotate(-8deg) translateY(1px)}33%{transform:rotate(2deg)}42%{transform:none}68%{transform:rotate(-10deg) translateY(1.5px)}73%{transform:rotate(-2deg)}100%{transform:rotate(-9deg) scale(1.02,.96)}}
@keyframes m-heavy{0%{opacity:1;transform:scaleY(.55)}28%{transform:scaleY(1.5)}33%{transform:scaleY(.3)}42%{transform:scaleY(.7)}68%{transform:scaleY(1.6)}73%{transform:scaleY(.85)}92%{opacity:1;transform:scaleY(1.8)}100%{opacity:0;transform:scaleY(1.8)}}
@keyframes m-eyes-off{0%,90%{opacity:1}96%,100%{opacity:0}}
@keyframes m-eyes-on{0%,90%{opacity:0}96%,100%{opacity:1}}
.monster[data-state=wake] .m-body{animation:m-stretch 2s ease-in-out both}
.monster[data-state=wake] .m-arm-a{animation:m-stretch-a 2s ease-in-out both}.monster[data-state=wake] .m-arm-b{animation:m-stretch-b 2s ease-in-out both}
.monster[data-state=wake] .m-lids{animation:m-open 2s ease-in-out both}
.monster[data-state=wake] .m-shut{animation:m-shut-out 2s linear both}
.monster[data-state=wake] .m-eyes{animation:m-eyes-in 2s linear both}
.monster[data-state=wake] .m-shout{opacity:1;animation:m-gape 2s ease-in-out both;transform-origin:32px 37px}
@keyframes m-stretch{0%{transform:rotate(-9deg) scale(1.02,.96)}50%,68%{transform:rotate(3deg) scale(.92,1.12)}100%{transform:none}}
@keyframes m-stretch-a{0%,100%{transform:none}50%,68%{transform:rotate(142deg)}}
@keyframes m-stretch-b{0%,100%{transform:none}50%,68%{transform:rotate(-142deg)}}
@keyframes m-open{0%,66%{opacity:0;transform:scaleY(1.8)}70%{opacity:1;transform:scaleY(1.5)}84%{transform:scaleY(.5)}90%{transform:scaleY(1.3)}100%{transform:scaleY(0)}}
@keyframes m-shut-out{0%,66%{opacity:1}70%,100%{opacity:0}}
@keyframes m-eyes-in{0%,66%{opacity:0}70%,100%{opacity:1}}
.monster[data-state=nap] .m-body{animation:m-sleep 1.9s ease-in-out infinite alternate}
.monster[data-state=nap] .m-tooth,.monster[data-state=nap] .m-smile{opacity:0}.monster[data-state=nap] .m-shout{opacity:1;animation:m-snore 1.9s ease-in-out infinite alternate;transform-origin:32px 38px}
@keyframes m-sleep{from{transform:rotate(-9deg) scale(1.02,.96)}to{transform:rotate(-7deg) scale(1,1.03)}}
@keyframes m-snore{from{transform:scale(.45)}to{transform:scale(.8)}}
.monster[data-state=nap] .m-zzz{opacity:1}.m-zzz text{font:800 13px/1 system-ui,sans-serif;fill:#5B6CF6;animation:m-zzz 3s linear 1.2s infinite both}.m-zzz text:nth-child(2){animation-delay:2.2s}.m-zzz text:nth-child(3){animation-delay:3.2s}
.m-zzz{display:none}.monster[data-state=nap] .m-zzz{display:inline}
@keyframes m-zzz{0%{opacity:0;transform:none}15%{opacity:1}70%{opacity:1}100%{opacity:0;transform:translate(15px,-26px)}}

/* Two more walks: a waddle from one foot to the other, and a skip. */
.monster[data-state=walk][data-gait=waddle] .m-all{animation:m-waddle .42s ease-in-out infinite alternate}
.monster[data-state=walk][data-gait=waddle] .m-leg-a{animation:m-foot .84s ease-in-out infinite}.monster[data-state=walk][data-gait=waddle] .m-leg-b{animation:m-foot .84s ease-in-out -.42s infinite}
.monster[data-state=walk][data-gait=waddle] .m-body{animation:none}
.monster[data-state=walk][data-gait=waddle] .m-arm-a{animation:none;transform:rotate(38deg)}.monster[data-state=walk][data-gait=waddle] .m-arm-b{animation:none;transform:rotate(-38deg)}
@keyframes m-waddle{from{transform:scaleX(var(--face,1)) rotate(-9deg)}to{transform:scaleX(var(--face,1)) rotate(9deg)}}
@keyframes m-foot{0%,50%,100%{transform:translate(0,0)}75%{transform:translate(2px,-5px)}}
.monster[data-state=walk][data-gait=skip] .m-all{animation:m-skip .52s infinite}
.monster[data-state=walk][data-gait=skip] .m-body{animation:m-skip-body .52s infinite}
.monster[data-state=walk][data-gait=skip] .m-leg-a{animation:m-skip-leg .52s infinite}.monster[data-state=walk][data-gait=skip] .m-leg-b{animation:m-skip-leg .52s infinite reverse}
.monster[data-state=walk][data-gait=skip] .m-arm-a{animation:m-skip-a .52s ease-in-out infinite}.monster[data-state=walk][data-gait=skip] .m-arm-b{animation:m-skip-b .52s ease-in-out infinite}
@keyframes m-skip{0%,16%,100%{transform:scaleX(var(--face,1));animation-timing-function:cubic-bezier(.2,.6,.4,1)}56%{transform:scaleX(var(--face,1)) translateY(-11px) rotate(4deg);animation-timing-function:cubic-bezier(.6,0,.8,.4)}}
@keyframes m-skip-body{0%,100%{transform:translateY(3px) scale(1.07,.9)}22%,80%{transform:scale(.97,1.05)}50%{transform:none}}
@keyframes m-skip-leg{0%,100%{transform:none}50%{transform:translate(4px,-3px) rotate(-14deg)}}
@keyframes m-skip-a{0%,100%{transform:rotate(8deg)}50%{transform:rotate(78deg)}}
@keyframes m-skip-b{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(-78deg)}}
@keyframes m-kick{from{transform:rotate(-9deg)}to{transform:rotate(9deg)}}
@keyframes m-sway{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}

.monster[data-state=crouch] .m-body{transform:translateY(5px) scale(1.07,.88);transition:transform .16s}
.monster[data-state=jump] .m-body{transform:scale(calc(1 - var(--stretch,0)*.7),calc(1 + var(--stretch,0)))}
.monster[data-state=jump] .m-arm-a{transform:rotate(calc(85deg + var(--air,0)*42deg))}.monster[data-state=jump] .m-arm-b{transform:rotate(calc(-85deg - var(--air,0)*42deg))}
.monster[data-state=fall] .m-arm-a{transform:rotate(112deg)}
.monster[data-state=fall] .m-arm-b{transform:rotate(-112deg)}
.monster[data-state=jump] .m-leg-a{transform:translateY(calc(var(--air,0)*3px - 1px)) rotate(calc(9deg - var(--air,0)*9deg))}.monster[data-state=jump] .m-leg-b{transform:translateY(calc(var(--air,0)*2px - 1px)) rotate(calc(-9deg + var(--air,0)*9deg))}
.monster[data-state=land] .m-body{animation:m-land .43s ease-out both}
.monster[data-state=land] .m-arm-a{animation:m-land-a .43s ease-out both}.monster[data-state=land] .m-arm-b{animation:m-land-b .43s ease-out both}
.monster[data-state=land]:not([data-on]) .m-puff{opacity:.55}
.monster[data-state=land] .m-puff circle{animation:m-puff .5s ease-out both;transform-box:fill-box;transform-origin:center}.monster[data-state=land] .m-puff circle:nth-child(-n+4){visibility:hidden}
@keyframes m-land{0%{transform:scale(.95,1.07)}26%{transform:translateY(calc(var(--impact,1)*7px)) scale(calc(1 + var(--impact,1)*.17),calc(1 - var(--impact,1)*.24))}58%{transform:translateY(-2px) scale(.95,1.06)}80%{transform:translateY(1px) scale(1.03,.97)}100%{transform:none}}
@keyframes m-land-a{0%{transform:rotate(125deg)}30%{transform:rotate(-12deg)}60%{transform:rotate(34deg)}100%{transform:none}}
@keyframes m-land-b{0%{transform:rotate(-125deg)}30%{transform:rotate(12deg)}60%{transform:rotate(-34deg)}100%{transform:none}}

.monster[data-state=held] .m-arm-a{animation:m-flail-a .17s linear infinite alternate}
.monster[data-state=held] .m-arm-b{animation:m-flail-b .15s linear infinite alternate}
.monster[data-state=held] .m-leg-a{animation:m-kick-hard .14s linear infinite alternate}
.monster[data-state=held] .m-leg-b{animation:m-kick-hard .16s linear infinite alternate-reverse}
.monster[data-state=held] .m-body{animation:m-wriggle .24s ease-in-out infinite alternate}
.monster[data-state=held] .m-pupils{animation:m-panic .4s steps(2) infinite}
@keyframes m-flail-a{from{transform:rotate(60deg)}to{transform:rotate(135deg)}}
@keyframes m-flail-b{from{transform:rotate(-60deg)}to{transform:rotate(-135deg)}}
@keyframes m-kick-hard{from{transform:rotate(-22deg)}to{transform:rotate(22deg)}}
@keyframes m-wriggle{from{transform:rotate(-7deg) scaleX(.96)}to{transform:rotate(7deg) scaleX(1.03)}}
@keyframes m-panic{from{transform:translate(-2px,-1px)}to{transform:translate(2px,1px)}}
.monster:is([data-state=held],[data-state=fall]) :is(.m-smile,.m-tooth){opacity:0}
.monster:is([data-state=held],[data-state=fall]) .m-shout{opacity:1}
.monster:is([data-state=held],[data-state=fall]) .m-lids{animation:none}
.monster[data-state=held] .m-sweat{animation:m-sweat .5s ease-out infinite}
@keyframes m-sweat{from{opacity:1;transform:translateY(3px)}to{opacity:0;transform:translateY(-7px)}}

.monster[data-state=brush] .m-arm-a{animation:m-brush-a .2s ease-in-out infinite alternate}
.monster[data-state=brush] .m-arm-b{animation:m-brush-b .2s ease-in-out .1s infinite alternate}
.monster[data-state=brush] .m-body{animation:m-shake .13s linear infinite alternate}
.monster[data-state=brush] .m-pupils{transform:translateY(3.5px)}
.monster[data-state=brush] .m-dust circle{animation:m-dust .7s ease-out infinite;transform-box:fill-box;transform-origin:center}
.monster[data-state=brush] .m-dust{opacity:1}.m-dust circle:nth-child(2){animation-delay:.2s!important}.m-dust circle:nth-child(3){animation-delay:.35s!important}.m-dust circle:nth-child(4){animation-delay:.5s!important}
@keyframes m-brush-a{from{transform:rotate(-38deg)}to{transform:rotate(-78deg)}}
@keyframes m-brush-b{from{transform:rotate(38deg)}to{transform:rotate(78deg)}}
@keyframes m-shake{from{transform:rotate(-2deg)}to{transform:rotate(2deg)}}
@keyframes m-dust{from{opacity:.9;transform:scale(.5)}to{opacity:0;transform:translateY(-9px) scale(1.7)}}

.monster:is([data-state=peek],[data-state=glare],[data-state=curse],[data-state=stomp],[data-state=pilot]) .m-brows,.monster:is([data-state=peek],[data-state=glare],[data-state=curse],[data-state=stomp],[data-state=pilot]) .m-grim{opacity:1}
.monster:is([data-state=peek],[data-state=glare],[data-state=curse],[data-state=stomp],[data-state=pilot]) :is(.m-smile,.m-tooth){opacity:0}
.monster:is([data-state=peek],[data-state=glare],[data-state=curse],[data-state=stomp],[data-state=pilot]) .m-lids{animation:none;transform:scaleY(.62)}
.monster[data-state=peek] .m-body{animation:m-sneak .5s ease-in-out infinite alternate}
.monster[data-state=peek] .m-pupils{transform:translateX(2.5px)}
@keyframes m-sneak{from{transform:translateY(2px) scaleY(.94)}to{transform:translateY(0)}}
.monster[data-state=glare] .m-arm-a{transform:rotate(-58deg)}.monster[data-state=glare] .m-arm-b{transform:rotate(58deg)}
.monster[data-state=glare] .m-leg-b{animation:m-tap .3s ease-in-out infinite alternate}
@keyframes m-tap{from{transform:none}to{transform:rotate(-9deg) translateY(-2px)}}
.m-puff{fill:#A9AFB8;opacity:0}
.monster:is([data-state=crash],[data-state=down]) .m-puff{opacity:1}
.monster:is([data-state=crash],[data-state=down]) .m-puff circle{animation:m-puff 1.1s ease-out both;transform-box:fill-box;transform-origin:center}
.m-puff circle:nth-child(1){--x:-30px;--y:-9px}.m-puff circle:nth-child(2){--x:30px;--y:-11px}.m-puff circle:nth-child(3){--x:-17px;--y:-20px}.m-puff circle:nth-child(4){--x:19px;--y:-17px}.m-puff circle:nth-child(5){--x:-42px;--y:-3px}.m-puff circle:nth-child(6){--x:40px;--y:-4px}
@keyframes m-puff{from{opacity:.95;transform:scale(.6)}to{opacity:0;transform:translate(var(--x),var(--y)) scale(2.6)}}
.monster[data-state=crash] .m-body{transform:translateY(11px) scale(1.28,.6)}
.monster[data-state=down] .m-all{transform:scaleX(var(--face,1)) translateY(-17px) rotate(-92deg);transition:transform .32s cubic-bezier(.5,0,.8,.6)}
.monster[data-state=down] .m-lids{animation:none;transform:scaleY(.8)}
.monster[data-state=down] .m-pupils{animation:m-dizzy .55s linear infinite}
.monster[data-state=down] .m-leg-a{animation:m-kick .5s ease-in-out infinite alternate}
.monster:is([data-state=crash],[data-state=down]) :is(.m-smile,.m-tooth){opacity:0}
.monster:is([data-state=crash],[data-state=down]) .m-grim{opacity:1}
@keyframes m-dizzy{0%,100%{transform:translate(0,2px)}25%{transform:translate(2px,0)}50%{transform:translate(0,-2px)}75%{transform:translate(-2px,0)}}
.monster[data-state=curse] .m-all{transition:transform .25s ease-out}
.monster[data-state=curse] .m-body{animation:m-shake .09s linear infinite alternate}
.monster[data-state=curse] .m-arm-a{animation:m-fist-a .16s linear infinite alternate}
.monster[data-state=curse] .m-arm-b{animation:m-fist-b .16s linear infinite alternate}
@keyframes m-fist-a{from{transform:rotate(112deg)}to{transform:rotate(138deg)}}
@keyframes m-fist-b{from{transform:rotate(-138deg)}to{transform:rotate(-112deg)}}
.monster[data-state=stomp] :is(.m-leg,.m-arm){animation-duration:.32s}
.monster-words{display:none;position:absolute;left:var(--shift,0px);bottom:64px;padding:5px 12px 6px;border:2px solid #12161C;border-radius:16px;background:#FFF;color:#C62828;font:800 17px/1.2 system-ui,sans-serif;letter-spacing:1.5px;white-space:nowrap;transform:translateX(-50%)}
.monster-words::after{content:"";position:absolute;left:calc(50% - var(--shift,0px) - 5px);bottom:-7px;width:10px;height:10px;border:solid #12161C;border-width:0 2px 2px 0;background:#FFF;transform:rotate(45deg)}
.monster[data-state=curse] .monster-words{display:block;animation:m-words .3s .2s cubic-bezier(.3,1.6,.6,1) both,m-rattle .14s .5s linear infinite alternate}
@keyframes m-words{from{opacity:0;transform:translateX(-50%) scale(.3)}to{opacity:1;transform:translateX(-50%)}}
@keyframes m-rattle{from{transform:translateX(-50%) rotate(-2deg)}to{transform:translateX(-50%) rotate(2deg)}}

/* A kiss for the visitor. */
.m-cheeks{fill:#FF8FB1;opacity:0}.m-heart{fill:#F0406C;opacity:0}.m-goggles{opacity:0}.m-goggles circle{fill:rgba(190,230,255,.28);stroke:#8A5A34;stroke-width:2.6}
.monster[data-state=kiss] .m-cheeks{animation:m-blush 3.6s ease-in-out both}
.monster[data-state=kiss] .m-body{animation:m-coy 3.6s ease-in-out both}
.monster[data-state=kiss] .m-eyes{animation:m-big 3.6s ease-in-out both;transform-origin:32px 26px}
.monster[data-state=kiss] .m-pupils{animation:m-adore 3.6s ease-in-out both;transform-origin:32px 26px}
.monster[data-state=kiss] .m-lids{animation:m-flutter 3.6s ease-in-out both;transform-origin:32px 15.5px}
.monster[data-state=kiss] .m-arm-b{animation:m-blow 3.6s ease-in-out both}
.monster[data-state=kiss] .m-shout{animation:m-pucker 3.6s linear both;transform-origin:32px 38px}
.monster[data-state=kiss] :is(.m-smile,.m-tooth){animation:m-unsmile 3.6s linear both}
.monster[data-state=kiss] .m-heart{animation:m-heart 3.6s ease-out both;transform-origin:44px 28px}
@keyframes m-blush{0%{opacity:0}20%,90%{opacity:.75}100%{opacity:0}}
@keyframes m-coy{0%{transform:none}16%{transform:rotate(-7deg)}30%{transform:rotate(6deg)}44%,54%{transform:rotate(-3deg) scale(.98,1.02)}64%{transform:rotate(5deg) scale(1.03,.99)}100%{transform:none}}
@keyframes m-big{0%,100%{transform:none}14%,92%{transform:scale(1.14)}}
@keyframes m-adore{0%,100%{transform:none}14%,92%{transform:translateY(-.5px) scale(1.12,1.2)}}
@keyframes m-flutter{0%,20%,27%,34%,100%{transform:scaleY(0)}23%,30%{transform:scaleY(1.3)}48%,56%{transform:scaleY(.8)}64%{transform:scaleY(0)}}
@keyframes m-blow{0%,34%{transform:none}46%,55%{transform:rotate(112deg)}66%,82%{transform:rotate(-62deg)}100%{transform:none}}
@keyframes m-pucker{0%,42%{opacity:0;transform:scale(.6)}46%,70%{opacity:1;transform:scale(.62)}76%,100%{opacity:0;transform:scale(.6)}}
@keyframes m-unsmile{0%,42%{opacity:1}46%,70%{opacity:0}76%,100%{opacity:1}}
@keyframes m-heart{0%,56%{opacity:0;transform:translate(-6px,8px) scale(.2)}60%{opacity:1}75%{transform:translate(8px,-12px) scale(1) rotate(10deg)}88%{opacity:1;transform:translate(3px,-27px) scale(1.5) rotate(-8deg)}100%{opacity:0;transform:translate(9px,-40px) scale(1.9) rotate(6deg)}}

/* Upside down on its hands. */
.m-hand{opacity:0}.m-hand path{fill:none;stroke:#4354DB;stroke-width:5;stroke-linecap:round}.m-hand circle{fill:#4354DB}
.monster:is([data-state=flip],[data-state=hands],[data-state=unflip]) .m-hand{opacity:1}
.monster:is([data-state=flip],[data-state=hands],[data-state=unflip]) .m-arm{opacity:0}
.monster[data-state=flip] .m-all{animation:m-over .62s ease-in-out both}.monster[data-state=unflip] .m-all{animation:m-over .52s ease-in-out both reverse}
.monster:is([data-state=flip],[data-state=unflip],[data-state=hands]) .m-all{transform-origin:32px 27.75px}
.monster[data-state=hands] .m-all{animation:m-teeter .9s ease-in-out infinite alternate}
.monster[data-state=hands] .m-hand-a{animation:m-paw .6s ease-in-out infinite;transform-origin:14px 35px}.monster[data-state=hands] .m-hand-b{animation:m-paw .6s ease-in-out -.3s infinite;transform-origin:50px 35px}
.monster[data-state=hands] .m-leg-a{animation:m-dangle .8s ease-in-out infinite alternate}.monster[data-state=hands] .m-leg-b{animation:m-dangle .8s ease-in-out -.5s infinite alternate-reverse}
.monster[data-state=hands] .m-cheeks{opacity:.7}.monster[data-state=hands] .m-pupils{transform:translateY(-1.5px)}
@keyframes m-over{0%{transform:scaleX(var(--face,1))}25%{transform:scaleX(var(--face,1)) translateY(5px) rotate(-12deg) scaleY(.92)}70%{transform:scaleX(var(--face,1)) translateY(-9px) rotate(130deg)}100%{transform:scaleX(var(--face,1)) rotate(180deg)}}
@keyframes m-teeter{from{transform:scaleX(var(--face,1)) rotate(174deg)}to{transform:scaleX(var(--face,1)) rotate(187deg)}}
@keyframes m-paw{0%,50%,100%{transform:none}75%{transform:scaleY(.84) rotate(5deg)}}
@keyframes m-dangle{from{transform:rotate(-13deg)}to{transform:rotate(15deg)}}

/* Away from the mouse. */
.monster[data-state=flee] .m-leg{animation-duration:.17s}.monster[data-state=flee] .m-body{animation-duration:.09s}
.monster[data-state=flee] .m-arm-a{animation:m-flail-a .13s linear infinite alternate}.monster[data-state=flee] .m-arm-b{animation:m-flail-b .12s linear infinite alternate}
.monster[data-state=flee] :is(.m-smile,.m-tooth){opacity:0}.monster[data-state=flee] .m-shout{opacity:1}.monster[data-state=flee] .m-lids{animation:none}
.monster[data-state=flee] .m-sweat{animation:m-sweat .4s ease-out infinite}.monster[data-state=flee] .m-pupils{transform:translate(-2.5px,0)}

/* Hook and rope. */
.monster-rope{position:absolute;top:0;left:0;width:0;transform-origin:0 0}
.monster-rope::before{content:"";position:absolute;inset:0 auto 0 -1.5px;width:3px;border-radius:2px;background:repeating-linear-gradient(160deg,#B98A55 0 4px,#8A6238 4px 7px)}
.monster-rope svg{position:absolute;left:-12px;top:-10px;fill:none;stroke:#6B7280;stroke-width:3;stroke-linecap:round}
.monster[data-state=throw] .m-arm-b{animation:m-lasso .33s linear infinite}
.monster[data-state=throw] .m-body{animation:m-shake .16s linear infinite alternate}
.monster:is([data-state=throw],[data-state=cast],[data-state=climb]) .m-pupils{transform:translate(1.5px,-3.5px)}
.monster[data-state=cast] .m-arm-b{transform:rotate(-135deg)}.monster[data-state=cast] .m-body{transform:rotate(6deg) scale(.97,1.04)}
@keyframes m-lasso{0%{transform:rotate(-120deg)}50%{transform:rotate(-165deg)}100%{transform:rotate(-120deg)}}
.monster[data-state=climb] .m-arm-a{animation:m-pull-a .6s ease-in-out infinite alternate}.monster[data-state=climb] .m-arm-b{animation:m-pull-b .6s ease-in-out infinite alternate}
.monster[data-state=climb] .m-leg-a{animation:m-cling .6s ease-in-out infinite alternate}.monster[data-state=climb] .m-leg-b{animation:m-cling .6s ease-in-out infinite alternate-reverse}
.monster[data-state=climb] .m-body{animation:m-heave .3s ease-in-out infinite alternate}
@keyframes m-pull-a{from{transform:rotate(168deg) scaleY(1.25)}to{transform:rotate(128deg)}}
@keyframes m-pull-b{from{transform:rotate(-128deg)}to{transform:rotate(-168deg) scaleY(1.25)}}
@keyframes m-cling{from{transform:translate(1px,-4px) rotate(-8deg)}to{transform:translateY(1px) rotate(5deg)}}
@keyframes m-heave{from{transform:scale(1.02,.97)}to{transform:scale(.97,1.05)}}

/* The biplane. */
.monster-plane{position:fixed;top:0;left:0;width:190px;height:130px;transform:translateX(-400px);transform-origin:50% 60%;will-change:transform}
.monster-plane>svg{position:absolute;inset:0;overflow:visible}
.monster-plane .monster{left:68px;top:88px}.monster-plane .monster svg{pointer-events:none;filter:none}
.monster-plane .m-arm-b{opacity:0}.p-fist{fill:none;stroke-linecap:round;transform-box:view-box;transform-origin:82px 70px;animation:p-fist .19s ease-in-out infinite alternate}@keyframes p-fist{from{transform:rotate(-13deg)}to{transform:rotate(9deg) translateY(-3px)}}
.monster-plane .m-goggles{opacity:1}.monster-plane .m-leg{opacity:0}
.monster-words i{display:block;font-style:normal;transform:scaleX(var(--way,1))}
.p-body{fill:#E5533D;stroke:#12161C;stroke-width:1.5;stroke-linejoin:round}.p-wing{fill:#FFC95C;stroke:#12161C;stroke-width:1.5}.p-strut{fill:none;stroke:#7A4B26;stroke-width:2.5}
.p-wheel{fill:#2A2F3A}.p-scarf{fill:#FFF;stroke:#C9CDD4;animation:p-scarf .35s ease-in-out infinite alternate;transform-origin:58px 66px;transform-box:view-box}
.p-prop{fill:rgba(90,60,30,.55);animation:p-prop .09s linear infinite alternate;transform-origin:171px 82px;transform-box:view-box}
.p-smoke circle{fill:#A9AFB8;animation:p-smoke 1.1s linear infinite both;transform-box:fill-box;transform-origin:center}
.p-smoke circle:nth-child(2){animation-delay:.28s}.p-smoke circle:nth-child(3){animation-delay:.55s}.p-smoke circle:nth-child(4){animation-delay:.82s}
@keyframes p-scarf{from{transform:rotate(-7deg) scaleY(.85)}to{transform:rotate(8deg) scaleY(1.15)}}
@keyframes p-prop{from{transform:scaleY(1)}to{transform:scaleY(.25)}}
@keyframes p-smoke{0%{opacity:.8;transform:scale(.6)}100%{opacity:0;transform:translate(-120px,-22px) scale(3)}}
/* A film gives way: the worried look, and the hole it leaves (break.js). */
.monster[data-state=uhoh] .m-sweat{opacity:1;animation:m-sweat .5s ease-out infinite}
.monster[data-state=uhoh] .m-pupils{transform:translateY(2.6px)}
.monster[data-state=uhoh] :is(.m-smile,.m-tooth){opacity:0}.monster[data-state=uhoh] .m-shout{opacity:1;transform:scale(.6);transform-origin:32px 38px}
.monster[data-state=uhoh] .m-body{animation:m-teeter-small .18s ease-in-out infinite alternate}
@keyframes m-teeter-small{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}
.monster-q{display:none;position:absolute;left:4px;bottom:62px;font:800 24px/1 system-ui,sans-serif;color:#2B45E0;transform:scaleX(var(--face,1))}
.monster-hole{position:absolute;pointer-events:none}
.monster-hole canvas{position:absolute;inset:0;width:100%;height:100%;display:block;filter:drop-shadow(0 0 1px #000)}
.monster-cracks{position:absolute;overflow:visible;fill:none;stroke:var(--ink,#12161C);stroke-linejoin:round;stroke-linecap:round;opacity:.7}
.monster-rim{stroke-width:2.2;opacity:.9;filter:drop-shadow(0 1px 0 rgba(255,255,255,.35))}
.monster-spark{position:absolute;width:5px;height:5px;margin:-2.5px 0 0 -2.5px;border-radius:50%;background:#FFE680;box-shadow:0 0 6px 2px #FFB238}
/* Costumes: one at a time, kept across pages. */
.m-wear{display:none}
.monster:is([data-wear=santa]) .m-santa,.monster[data-wear=shades] .m-shades,.monster[data-wear=party] .m-party,.monster[data-wear=crown] .m-crown,.monster[data-wear=bowtie] .m-bowtie,.monster[data-wear=scarf] .m-scarf{display:inline}
.monster[data-state=dress] .m-puff{opacity:1}
.monster[data-state=dress] .m-puff circle{animation:m-puff .9s ease-out both;transform-box:fill-box;transform-origin:center}
.monster[data-state=dress] .m-all{animation:m-twirl .9s ease-in-out both}
@keyframes m-twirl{0%{transform:scaleX(var(--face,1))}25%{transform:scaleX(calc(var(--face,1)*-.2)) translateY(-6px)}50%{transform:scaleX(calc(var(--face,1)*-1)) translateY(-8px)}75%{transform:scaleX(calc(var(--face,1)*.2)) translateY(-4px)}100%{transform:scaleX(var(--face,1))}}

/* Three more walks: on tiptoe, a march with high knees, and a moonwalk (it faces back the way it came). */
.monster[data-state=walk][data-gait=tiptoe] .m-all{animation:m-tiptoe .5s ease-in-out infinite alternate}
.monster[data-state=walk][data-gait=tiptoe] .m-leg-a{animation:m-tip .5s ease-in-out infinite}.monster[data-state=walk][data-gait=tiptoe] .m-leg-b{animation:m-tip .5s ease-in-out -.25s infinite}
.monster[data-state=walk][data-gait=tiptoe] .m-arm-a{animation:none;transform:rotate(105deg)}.monster[data-state=walk][data-gait=tiptoe] .m-arm-b{animation:none;transform:rotate(-105deg)}
.monster[data-state=walk][data-gait=tiptoe] .m-pupils{transform:translateX(-2.5px)}
.monster[data-state=walk][data-gait=tiptoe] .m-body{animation:m-sneak 1s ease-in-out infinite alternate}
@keyframes m-tiptoe{from{transform:scaleX(var(--face,1)) translateY(-3px)}to{transform:scaleX(var(--face,1)) translateY(-5px)}}
@keyframes m-tip{0%,100%{transform:translateX(2px)}50%{transform:translate(-2px,-3px)}}
@keyframes m-sneak{from{transform:rotate(-4deg)}to{transform:rotate(-7deg) translateY(1px)}}
.monster[data-state=walk][data-gait=march] .m-leg-a{animation:m-knee .5s linear infinite}.monster[data-state=walk][data-gait=march] .m-leg-b{animation:m-knee .5s linear -.25s infinite}
.monster[data-state=walk][data-gait=march] .m-arm-a{animation:m-pump .5s ease-in-out infinite alternate}.monster[data-state=walk][data-gait=march] .m-arm-b{animation:m-pump .5s ease-in-out infinite alternate-reverse}
.monster[data-state=walk][data-gait=march] .m-body{animation:m-bob .25s ease-in-out infinite alternate}
.monster[data-state=walk][data-gait=march] .m-pupils{transform:translate(1.5px,-1.5px)}
@keyframes m-knee{0%{transform:none}25%{transform:translate(1px,-9px)}50%,100%{transform:none}}
@keyframes m-pump{from{transform:rotate(-40deg)}to{transform:rotate(40deg)}}
.monster[data-state=walk][data-gait=moon] .m-all{transform:scaleX(calc(var(--face,1)*-1))}
.monster[data-state=walk][data-gait=moon] .m-leg-a{animation:m-glide .7s ease-in-out infinite}.monster[data-state=walk][data-gait=moon] .m-leg-b{animation:m-glide .7s ease-in-out -.35s infinite}
.monster[data-state=walk][data-gait=moon] .m-body{animation:m-breathe .35s ease-in-out infinite alternate}
.monster[data-state=walk][data-gait=moon] .m-arm-a{animation:none;transform:rotate(25deg)}.monster[data-state=walk][data-gait=moon] .m-arm-b{animation:none;transform:rotate(-60deg)}
.monster[data-state=walk][data-gait=moon] .m-pupils{transform:translateX(-2px)}
@keyframes m-glide{0%{transform:translate(4px,-3px)}45%{transform:translate(4px,0)}100%{transform:translate(-5px,0)}}

/* Gestures. */
.monster[data-state=dance] .m-all{animation:m-dance .45s ease-in-out infinite alternate}
.monster[data-state=dance] .m-arm-a{animation:m-dance-a .45s ease-in-out infinite alternate}.monster[data-state=dance] .m-arm-b{animation:m-dance-b .45s ease-in-out infinite alternate}
.monster[data-state=dance] .m-leg-a{animation:m-tip .45s ease-in-out infinite}.monster[data-state=dance] .m-leg-b{animation:m-tip .45s ease-in-out -.22s infinite}
.monster[data-state=dance] .m-shut{opacity:1}.monster[data-state=dance] .m-white,.monster[data-state=dance] .m-pupils{opacity:0}.monster[data-state=dance] .m-cheeks{opacity:.5}
@keyframes m-dance{from{transform:scaleX(var(--face,1)) rotate(-8deg) translateY(-2px)}to{transform:scaleX(var(--face,1)) rotate(8deg)}}
@keyframes m-dance-a{from{transform:rotate(150deg)}to{transform:rotate(60deg)}}
@keyframes m-dance-b{from{transform:rotate(-60deg)}to{transform:rotate(-150deg)}}
.monster[data-state=bow] .m-body{animation:m-bow 1.9s ease-in-out both}
.monster[data-state=bow] .m-arm-a{animation:m-bow-arm 1.9s ease-in-out both}
@keyframes m-bow{0%,100%{transform:none}30%,70%{transform:rotate(32deg) translateY(2px)}}
@keyframes m-bow-arm{0%,100%{transform:none}30%,70%{transform:rotate(-60deg)}}
.monster[data-state=sneeze] .m-body{animation:m-sneeze 2.3s ease-in both}
.monster[data-state=sneeze] .m-shut{animation:m-shut-now 2.3s both}
.monster[data-state=sneeze] .m-eyes{animation:m-shut-eyes 2.3s both}
.monster[data-state=sneeze] .m-shout{animation:m-achoo 2.3s both;transform-origin:32px 38px}
.monster[data-state=sneeze] .m-dust{animation:m-spray 2.3s ease-out both}
@keyframes m-sneeze{0%{transform:none}50%{transform:rotate(-10deg) translateY(-1px)}62%{transform:rotate(-14deg)}70%{transform:rotate(14deg) translateY(2px)}82%{transform:rotate(9deg)}100%{transform:none}}
@keyframes m-shut-now{0%,40%{opacity:0}48%,82%{opacity:1}90%,100%{opacity:0}}
@keyframes m-shut-eyes{0%,40%{opacity:1}48%,82%{opacity:0}90%,100%{opacity:1}}
@keyframes m-achoo{0%,20%{opacity:0;transform:scale(.4)}45%,64%{opacity:1;transform:scale(.7)}70%,78%{opacity:1;transform:scale(1.2)}88%,100%{opacity:0}}
@keyframes m-spray{0%,68%{opacity:0;transform:none}72%{opacity:.9;transform:translateX(6px)}100%{opacity:0;transform:translate(16px,-4px) scale(1.4)}}
.monster[data-state=flex] .m-arm-a{animation:m-flex-a .6s ease-in-out infinite alternate}.monster[data-state=flex] .m-arm-b{animation:m-flex-b .6s ease-in-out infinite alternate}
.monster[data-state=flex] .m-body{animation:m-puffup .6s ease-in-out infinite alternate}
.monster[data-state=flex] .m-brows{opacity:1;transform:translateY(-3px) scaleY(-.5);transform-origin:32px 19px}
@keyframes m-flex-a{from{transform:rotate(95deg)}to{transform:rotate(125deg)}}
@keyframes m-flex-b{from{transform:rotate(-95deg)}to{transform:rotate(-125deg)}}
@keyframes m-puffup{from{transform:none}to{transform:scale(1.06,1.03)}}
.monster[data-state=scratch] .m-arm-b{animation:m-scratch .18s ease-in-out infinite alternate}
.monster[data-state=scratch] .m-pupils{transform:translate(2px,-3px)}
.monster[data-state=scratch] :is(.m-smile,.m-tooth){opacity:0}.monster[data-state=scratch] .m-flat{opacity:1}
.monster[data-state=scratch] .monster-q{display:block;animation:m-words .3s .5s cubic-bezier(.3,1.6,.6,1) both}
@keyframes m-scratch{from{transform:rotate(-140deg)}to{transform:rotate(-158deg)}}
/* The swing, and the bounce trick (swing.js). */
.monster-swing{position:absolute;left:0;top:0;width:1px;height:1px;overflow:visible;pointer-events:none}
.s-rope{fill:none;stroke:#8A5A34;stroke-width:2;stroke-linecap:round}.s-seat{stroke:#B4541A;stroke-width:6;stroke-linecap:round}.s-knots{stroke:#5A3A22;stroke-width:3;stroke-linecap:round}
.monster[data-state=tie] .m-all{transform:scaleX(var(--face,1)) translateY(6px) scaleY(.86)}
.monster[data-state=tie] .m-arm-a{animation:m-knot .22s ease-in-out infinite alternate}.monster[data-state=tie] .m-arm-b{animation:m-knot .22s ease-in-out -.11s infinite alternate}
.monster[data-state=tie] .m-pupils{transform:translateY(3px)}
@keyframes m-knot{from{transform:rotate(-20deg)}to{transform:rotate(-55deg)}}
.monster[data-state=swing] .m-arm-a{transform:rotate(150deg)}.monster[data-state=swing] .m-arm-b{transform:rotate(-150deg)}
.monster[data-state=swing] .m-leg{transform:rotate(-70deg) translateX(-2px);transform-origin:32px 46px}
.monster[data-state=swing] .m-all{transform:scaleX(var(--face,1)) translateY(8px)}
.monster[data-state=swing] .m-cheeks{opacity:.5}
.monster:is([data-state=hang],[data-state=grip]) .m-arm-a{transform:rotate(165deg)}.monster:is([data-state=hang],[data-state=grip]) .m-arm-b{transform:rotate(-165deg)}
.monster:is([data-state=hang],[data-state=grip]) .m-leg-a{animation:m-kick .25s ease-in-out infinite alternate}.monster:is([data-state=hang],[data-state=grip]) .m-leg-b{animation:m-kick .25s ease-in-out -.12s infinite alternate}
.monster:is([data-state=hang],[data-state=grip]) .m-sweat{opacity:1;animation:m-sweat .5s ease-out infinite}
.monster[data-state=hang] .m-eyes{transform:scale(1.15);transform-origin:32px 26px}.monster[data-state=hang] .m-pupils{transform:translateY(-3px)}
.monster:is([data-state=hang],[data-state=grip]) :is(.m-smile,.m-tooth){opacity:0}.monster:is([data-state=hang],[data-state=grip]) .m-shout{opacity:1}
@keyframes m-kick{from{transform:rotate(-24deg)}to{transform:rotate(24deg)}}
.monster[data-state=relief] .m-shut{opacity:1}.monster[data-state=relief] :is(.m-white,.m-pupils){opacity:0}
.monster[data-state=relief] .m-body{animation:m-sigh 1.6s ease-in-out both}
.monster[data-state=relief] .m-arm-b{animation:m-wipe 1.6s ease-in-out both}
.monster[data-state=relief] .m-sweat{opacity:.8}
@keyframes m-sigh{0%{transform:none}35%{transform:scale(1.07,1.05)}100%{transform:scale(.97,.95) translateY(2px)}}
@keyframes m-wipe{0%,100%{transform:none}30%,70%{transform:rotate(-140deg)}50%{transform:rotate(-125deg)}}
.monster[data-state=thanks] .m-arm-a{transform:rotate(70deg)}.monster[data-state=thanks] .m-arm-b{transform:rotate(-70deg)}
.monster[data-state=thanks] .m-body{animation:m-bow 2.2s ease-in-out both}
.monster[data-state=thanks] .m-cheeks{opacity:.7}.monster[data-state=thanks] .m-heart{animation:m-love 2.2s ease-out both}
.monster[data-state=boing] .m-all{transform:scaleX(var(--face,1)) scale(1.12,.82)}
.monster svg{transform:rotate(var(--spin,0deg));transform-origin:28px 30px}
.monster[data-state=flip-air] .m-leg{transform:translateY(-6px)}.monster[data-state=flip-air] .m-arm-a{transform:rotate(60deg)}.monster[data-state=flip-air] .m-arm-b{transform:rotate(-60deg)}
.monster[data-state=pose] .m-arm-a{animation:m-ta-da 2s ease-out both}.monster[data-state=pose] .m-arm-b{animation:m-ta-da-b 2s ease-out both}
.monster[data-state=pose] .m-wink{opacity:1}.monster[data-state=pose] .m-wink-lid{opacity:1}
.monster[data-state=pose] .m-cheeks{opacity:.5}
@keyframes m-ta-da{0%{transform:none}20%,80%{transform:rotate(130deg)}100%{transform:none}}
@keyframes m-ta-da-b{0%,30%{transform:none}45%,85%{transform:rotate(-40deg)}100%{transform:none}}
.monster-thud{position:absolute;width:0;height:0;pointer-events:none}.monster-thud i{position:absolute;left:0;bottom:0;width:18px;height:18px;border-radius:50%;background:#C9CDD3}
.m-wink,.m-wink-lid{opacity:0}.m-wink-lid{fill:#5B6CF6}.m-wink{fill:none;stroke:#12161C;stroke-width:2.4;stroke-linecap:round}
.monster-crumb{position:absolute;width:5px;height:5px;margin:-2.5px 0 0 -2.5px;box-sizing:border-box;border:1px solid;border-radius:1px;pointer-events:none}
.monster[data-state=munch] .m-shout{animation:m-chomp .25s ease-in-out infinite alternate;transform-origin:32px 38px}
.monster[data-state=munch] :is(.m-smile,.m-tooth){opacity:0}
.monster[data-state=munch] .m-shut{opacity:1}.monster[data-state=munch] :is(.m-white,.m-pupils){opacity:0}
.monster[data-state=munch] .m-cheeks{opacity:.6}
.monster[data-state=munch] .m-arm-a{transform:rotate(80deg)}.monster[data-state=munch] .m-arm-b{transform:rotate(-80deg)}
.monster[data-state=munch] .m-body{animation:m-chew .25s ease-in-out infinite alternate}
@keyframes m-chomp{from{opacity:1;transform:scale(.9,.5)}to{opacity:1;transform:scale(.6,.15)}}
@keyframes m-chew{to{transform:scale(1.03,.97)}}
.monster[data-state=full] .m-arm-a{animation:m-pat .3s ease-in-out infinite alternate}
.monster[data-state=full] .m-body{transform:scale(1.07,1)}
.monster[data-state=full] .m-cheeks{opacity:.5}.monster[data-state=full] .m-shut{opacity:1}.monster[data-state=full] :is(.m-white,.m-pupils){opacity:0}
@keyframes m-pat{from{transform:rotate(40deg)}to{transform:rotate(60deg)}}
.m-coil{opacity:0}
.monster[data-state=fetch-coil] .m-coil{animation:m-out 1.3s ease-in-out both;transform-origin:32px 48px}
.monster[data-state=fetch-coil] .m-arm-b{animation:m-reach 1.3s ease-in-out both}
@keyframes m-reach{0%,100%{transform:none}35%,55%{transform:rotate(-150deg)}}
.monster[data-state=tie] .m-coil{opacity:1;transform:translate(-6px,6px) scale(.8);transform-origin:32px 48px}
.monster[data-state=lower] .m-all{transform:scaleX(var(--face,1)) translateY(5px) scaleY(.9)}
.monster[data-state=lower] .m-arm-a{animation:m-haul .5s ease-in-out infinite alternate}.monster[data-state=lower] .m-arm-b{animation:m-haul .5s ease-in-out -.25s infinite alternate}
.monster[data-state=lower] .m-pupils{transform:translate(2px,3px)}
@keyframes m-haul{from{transform:rotate(-30deg)}to{transform:rotate(-80deg)}}
.monster-swing.s-bare .s-seat{opacity:0}
.monster-patch{position:absolute;pointer-events:none}
.monster-tape{position:absolute;height:22px;transform:translate(-50%,-50%) rotate(var(--turn));background:linear-gradient(180deg,rgba(255,255,255,.18),rgba(0,0,0,.08)),#AEB4BB;opacity:.88;box-shadow:0 1px 2px rgba(0,0,0,.25);
  clip-path:polygon(0 8%,3% 0,6% 10%,9% 2%,91% 0,94% 9%,97% 1%,100% 10%,100% 92%,97% 100%,94% 90%,91% 98%,9% 100%,6% 91%,3% 99%,0 90%)}
.monster-nail{position:absolute;width:9px;height:9px;margin:-4.5px 0 0 -4.5px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#E6E9ED 0 18%,#8A929C 45%,#4B525B 100%);box-shadow:0 1px 1.5px rgba(0,0,0,.45)}
.monster-nail::after{content:'';position:absolute;left:50%;top:50%;width:6px;height:1.2px;margin:-.6px 0 0 -3px;background:rgba(40,44,50,.7);transform:rotate(var(--turn))}
@media print{.monster-layer{display:none}}

/* It goes for good: it flickers out of existence. */
.monster.m-gone{animation:m-gone .9s steps(6,end) forwards}
@keyframes m-gone{0%{opacity:1;filter:none}30%{opacity:.2}45%{opacity:.9;filter:hue-rotate(160deg) blur(1px)}60%{opacity:0}75%{opacity:.6;filter:hue-rotate(-90deg) contrast(2)}100%{opacity:0}}

/* The falling copy of a broken panel lies above its hole and below the monster. */
.monster-hole{z-index:1}.monster-piece{z-index:2;pointer-events:none}

/* The cookie in both hands (cookie.js), in the drawing's units. Both arms hold it from the sides wherever it goes: kneeling down to
   take it off the button, held up high to be seen, carried, and at the mouth while it eats. */
.m-cookie{transform-origin:32px 46px;transition:transform .3s ease}
.monster[data-carry] .m-arm-a{animation:none;transform:rotate(-55deg)}
.monster[data-carry] .m-arm-b{animation:none;transform:rotate(55deg)}
.monster[data-carry][data-state=grab] .m-body{animation:m-kneel 1s ease-in-out both;transform-origin:32px 62px}
.monster[data-carry][data-state=grab] .m-arm-a{animation:m-take-a 1s ease-in-out both}
.monster[data-carry][data-state=grab] .m-arm-b{animation:m-take-b 1s ease-in-out both}
.monster[data-carry][data-state=grab] .m-cookie{animation:m-lift 1s ease-in-out both}
@keyframes m-kneel{0%,100%{transform:none}30%,48%{transform:translateY(16px) scaleY(.66)}}
@keyframes m-take-a{0%{transform:none}28%{transform:rotate(-10deg)}38%,100%{transform:rotate(-55deg)}}
@keyframes m-take-b{0%{transform:none}28%{transform:rotate(10deg)}38%,100%{transform:rotate(55deg)}}
@keyframes m-lift{0%,37%{opacity:0;transform:translateY(24px) scale(1.14,1.73)}38%,48%{opacity:1;transform:translateY(24px) scale(1.14,1.73)}100%{opacity:1;transform:none}}
.monster[data-carry][data-state=show] .m-arm-a{transform:rotate(-50deg)}
.monster[data-carry][data-state=show] .m-arm-b{transform:rotate(50deg)}
.monster[data-carry][data-state=show] .m-cookie{animation:m-present 1.7s ease-in-out both}
@keyframes m-present{0%{transform:none}25%{transform:translateY(-5px) scale(1.12) rotate(-8deg)}45%{transform:translateY(-3px) scale(1.1) rotate(7deg)}65%{transform:translateY(-5px) scale(1.12) rotate(-5deg)}85%,100%{transform:translateY(-3px) scale(1.1)}}
.monster[data-carry][data-state=show] :is(.m-smile,.m-tooth){opacity:1}
.monster[data-carry=eating][data-state=munch] .m-arm-a{transform:rotate(-68deg)}
.monster[data-carry=eating][data-state=munch] .m-arm-b{transform:rotate(68deg)}
.monster[data-carry=eating][data-state=munch] .m-cookie{transform:translateY(-6px) scale(.9)}

/* With the page (content.js): a shoulder to a word, a tug at a list, a drum solo, a press on the light switch, and the dark. */
.monster[data-state=push] .m-arm-a{transform:rotate(-75deg)}.monster[data-state=push] .m-arm-b{transform:rotate(75deg)}
.monster[data-state=push] .m-body{animation:m-chew .3s ease-in-out infinite alternate}
.monster[data-state=pull] .m-arm-a{transform:rotate(-110deg)}.monster[data-state=pull] .m-arm-b{transform:rotate(110deg)}
.monster[data-state=pull] .m-leg-a{transform:rotate(14deg)}.monster[data-state=pull] .m-leg-b{transform:rotate(-8deg)}
.monster[data-state=drum] .m-arm-a{animation:m-drum .14s ease-in-out infinite alternate}
.monster[data-state=drum] .m-arm-b{animation:m-drum .14s ease-in-out -.07s infinite alternate-reverse}
@keyframes m-drum{from{transform:rotate(-55deg)}to{transform:rotate(15deg)}}
.monster[data-state=click] .m-leg-b{animation:m-press .4s ease-in-out both;transform-origin:32px 46px}
@keyframes m-press{40%{transform:translateY(-5px)}70%{transform:translateY(2px)}}
.monster-shade{position:fixed;inset:0;z-index:2;pointer-events:none;background:rgba(6,8,12,.66);opacity:0}
.monster-shadow{position:absolute;z-index:2;pointer-events:none;transform-origin:50% 100%;filter:brightness(0) blur(1.5px);opacity:0}
.monster-shadow svg{display:block}
/* The kick: the front leg swings back, then through, the arms out for balance, the body leaning back. */
.monster[data-state=kick] .m-leg-b{animation:m-kick 1.1s cubic-bezier(.4,0,.2,1) both}
.monster[data-state=kick] .m-body{animation:m-kick-body 1.1s ease-in-out both}
.monster[data-state=kick] .m-arm-a{animation:m-kick-a 1.1s ease-in-out both}.monster[data-state=kick] .m-arm-b{animation:m-kick-b 1.1s ease-in-out both}
.monster[data-state=kick] .m-pupils{transform:translate(2px,1.5px)}
@keyframes m-kick{0%{transform:none}24%{transform:rotate(28deg)}30%{transform:rotate(-72deg)}46%{transform:rotate(-64deg)}70%,100%{transform:none}}
@keyframes m-kick-body{0%,100%{transform:none}24%{transform:rotate(4deg) translateX(1px)}32%,48%{transform:rotate(-7deg) translateX(-1.5px)}}
@keyframes m-kick-a{0%,100%{transform:none}30%,55%{transform:rotate(70deg)}}
@keyframes m-kick-b{0%,100%{transform:none}24%{transform:rotate(30deg)}32%,55%{transform:rotate(-80deg)}}
/* Moods after a sulk: a scowl, then a pout, then a sigh while the frown melts away and the smile comes back, all fading gently. */
.monster[data-mood] :is(.m-brows,.m-smile,.m-tooth,.m-flat,.m-grim){transition:opacity 1.4s ease-in-out,transform 1.4s ease-in-out}
.monster[data-mood=cross] .m-brows{opacity:.9}.monster[data-mood=cross] :is(.m-smile,.m-tooth){opacity:0}.monster[data-mood=cross] .m-grim{opacity:1}
.monster[data-mood=sulky] .m-brows{opacity:.45;transform:translateY(-1px)}.monster[data-mood=sulky] :is(.m-smile,.m-tooth){opacity:0}.monster[data-mood=sulky] .m-flat{opacity:1}
.monster[data-mood=easy] .m-brows{opacity:0;transform:translateY(-2px)}
.monster[data-state=sigh] .m-body{animation:m-sigh 2s ease-in-out both}
.monster[data-state=sigh] .m-lids{animation:m-sigh-lids 2s ease-in-out both}
.monster[data-state=sigh] .m-arm-a{animation:m-sigh-a 2s ease-in-out both}.monster[data-state=sigh] .m-arm-b{animation:m-sigh-b 2s ease-in-out both}
.monster[data-state=sigh] .m-pupils{transform:translateY(-1.5px)}
@keyframes m-sigh{0%,100%{transform:none}38%{transform:translateY(-1.8px) scale(1.04,1.06)}72%{transform:translateY(1.2px) scale(1.03,.95)}}
@keyframes m-sigh-lids{0%,40%,100%{transform:scaleY(0)}62%,80%{transform:scaleY(1.05)}}
@keyframes m-sigh-a{0%,100%{transform:none}38%{transform:rotate(-14deg)}72%{transform:rotate(10deg)}}
@keyframes m-sigh-b{0%,100%{transform:none}38%{transform:rotate(14deg)}72%{transform:rotate(-10deg)}}

/* More natural. Teeter: a look over the edge, arms going round. */
.monster[data-state=teeter] .m-all{animation:m-edge 1.6s ease-in-out both}
.monster[data-state=teeter] .m-arm-a{animation:m-mill-a .3s ease-in-out infinite alternate}.monster[data-state=teeter] .m-arm-b{animation:m-mill-b .3s ease-in-out .15s infinite alternate}
.monster[data-state=teeter] .m-pupils{transform:translate(2px,3.5px)}
.monster[data-state=teeter] :is(.m-smile,.m-tooth){opacity:0}.monster[data-state=teeter] .m-grim{opacity:1}.monster[data-state=teeter] .m-sweat{opacity:1;animation:m-sweat .6s ease-out infinite}
@keyframes m-edge{0%{transform:scaleX(var(--face,1))}22%{transform:scaleX(var(--face,1)) rotate(11deg)}34%{transform:scaleX(var(--face,1)) rotate(6deg)}48%{transform:scaleX(var(--face,1)) rotate(13deg)}70%{transform:scaleX(var(--face,1)) translateX(-2px) rotate(-3deg)}100%{transform:scaleX(var(--face,1))}}
@keyframes m-mill-a{from{transform:rotate(60deg)}to{transform:rotate(170deg)}}
@keyframes m-mill-b{from{transform:rotate(-60deg)}to{transform:rotate(-170deg)}}
/* Watching somebody type. */
.monster[data-state=watch] .m-body{animation:m-breathe 1.3s ease-in-out infinite alternate}
.monster[data-state=watch] .m-all{transform:scaleX(var(--face,1)) rotate(4deg);transition:transform .4s ease-in-out}
/* Holding on while the page scrolls fast. */
.monster[data-state=cling] .m-body{transform:translateY(2px) scale(1.06,.92)}
.monster[data-state=cling] .m-arm-a{transform:rotate(70deg)}.monster[data-state=cling] .m-arm-b{transform:rotate(-70deg)}
.monster[data-state=cling] :is(.m-smile,.m-tooth){opacity:0}.monster[data-state=cling] .m-shout{opacity:1}
/* Its text selected: puzzled. */
.monster[data-state=puzzled] .m-pupils{transform:translateY(3.5px)}
.monster[data-state=puzzled] .m-all{transform:scaleX(var(--face,1)) rotate(-6deg);transition:transform .3s ease-out}
.monster[data-state=puzzled] .monster-q{display:block;animation:m-words .3s .3s cubic-bezier(.3,1.6,.6,1) both}
/* Poked on a phone: it giggles. */
.monster[data-state=giggle] .m-body{animation:m-shake .09s linear infinite alternate}
.monster[data-state=giggle] .m-shut{opacity:1}.monster[data-state=giggle] :is(.m-white,.m-pupils){opacity:0}.monster[data-state=giggle] .m-cheeks{opacity:.8}
/* The mouse pointer: reaching for it, tugging at it, hanging from it. */
.monster[data-state=reach] .m-arm-b{transform:rotate(-140deg);transition:transform .35s ease-out}
.monster[data-state=reach] .m-all{transform:scaleX(var(--face,1)) translateY(-2px) scale(.97,1.05);transition:transform .35s ease-out}
.monster[data-state=tug] .m-arm-a{transform:rotate(-120deg)}.monster[data-state=tug] .m-arm-b{opacity:0}
.monster[data-state=tug] .m-hand-b{opacity:1;transform-origin:50px 35px;animation:m-tug .22s ease-in-out infinite alternate}
.monster[data-state=grip] .m-hand{opacity:1}.monster[data-state=grip] :is(.m-arm-a,.m-arm-b){opacity:0}
.monster[data-state=grip] .m-hand-a{transform-origin:14px 35px;transform:rotate(32deg)}.monster[data-state=grip] .m-hand-b{transform-origin:50px 35px;transform:rotate(-32deg)}
.monster[data-state=tug] .m-leg-a{animation:m-kick .3s ease-in-out infinite alternate}
.monster[data-state=tug] .m-cheeks{opacity:.6}
@keyframes m-tug{from{transform:rotate(0deg)}to{transform:rotate(14deg)}}
.monster-pointer,.monster-pointer *{cursor:none!important}
.monster-pointer-fake{position:absolute;top:0;left:0;width:0;height:0;z-index:6;pointer-events:none}
.monster-pointer-fake svg{position:absolute;left:0;top:0;display:block;filter:drop-shadow(0 1px 1px rgba(0,0,0,.25))}
`;

  // src/host.js
  var FOREIGN = ".monster-layer{z-index:2147483000}";
  var PAGE = ".monster-pointer,.monster-pointer *{cursor:none!important}";
  var root = null;
  var sheet = null;
  var end = { at: -Infinity, y: 0 };
  var styles = (target, text) => {
    try {
      const made = new CSSStyleSheet();
      made.replaceSync(text);
      target.adoptedStyleSheets = [...target.adoptedStyleSheets, made];
      return () => {
        target.adoptedStyleSheets = [...target.adoptedStyleSheets].filter((one) => one !== made);
      };
    } catch (e) {
      const made = document.createElement("style");
      made.textContent = text;
      (target.head ?? target).append(made);
      return () => made.remove();
    }
  };
  var host = {
    memory: "little-monster",
    surface: "body *",
    reach: 2.5,
    main: "body",
    skip: "iframe, [data-monster-skip]",
    film: "video",
    breaks: "video, img",
    pictures: true,
    cookie: null,
    lamp: null,
    shy: false,
    sneak: 0,
    mend: 2e4,
    trampoline: null,
    // A selector: a round button that keeps to the window, such as "back to top".
    toy: () => {
      const button3 = host.trampoline ? document.querySelector(host.trampoline) : null;
      return button3 ? { frame: button3, button: button3, mark: button3.querySelector("svg, img, i") } : null;
    },
    // In a shadow root of its own: the page's styles do not reach the monster, and the monster's styles do not reach the page.
    // Outside of <body>, which may belong to a framework.
    mount: (layer2) => {
      root = document.createElement("little-monster");
      root.className = "monster-root";
      root.setAttribute("aria-hidden", "true");
      const shadow = root.attachShadow({ mode: "open" });
      styles(shadow, monster_default + FOREIGN);
      sheet = styles(document, PAGE);
      shadow.append(layer2);
      document.documentElement.append(root);
      return layer2;
    },
    unmount: () => {
      sheet?.();
      root?.remove();
      root = sheet = null;
    },
    // Some pages keep <body> as high as the window and let its content overflow: the scroll height knows better. Measured without the
    // monster's own layer, and at most every two seconds.
    bottom: () => {
      const now = performance.now();
      if (now - end.at > 2e3) {
        const layer2 = root?.shadowRoot.querySelector(".monster-layer");
        const was = layer2?.style.height;
        if (layer2) {
          layer2.style.height = "0";
        }
        end = { at: now, y: Math.max(document.body.getBoundingClientRect().bottom + scrollY, document.documentElement.scrollHeight) };
        if (layer2) {
          layer2.style.height = was;
        }
      }
      return end.y - scrollY;
    }
  };

  // src/ground.js
  var SKIP = () => `[data-monster-broken], ${host.skip ? `${host.skip}, ` : ""}dialog, template, script, style, svg, [hidden], [aria-hidden="true"]`;
  var TEXTS = "h1, h2, h3, h4, p, li, dt, dd, figcaption, summary, blockquote";
  var MARGIN = 22;
  var found = [];
  var pen = null;
  var inkTop = (el2, rect) => {
    pen ??= document.createElement("canvas").getContext("2d");
    const style = getComputedStyle(el2);
    pen.font = style.font || `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    let sample = (el2.textContent ?? "").trim().slice(0, 60);
    if (style.textTransform === "uppercase" || style.fontVariantCaps.includes("small-caps")) {
      sample = sample.toUpperCase();
    }
    const m = pen.measureText(sample || "x");
    const font = m.fontBoundingBoxAscent + m.fontBoundingBoxDescent;
    const scale = style.fontVariantCaps.includes("small-caps") && style.textTransform !== "uppercase" ? 0.78 : 1;
    const ink2 = /\p{Ll}/u.test(sample) ? pen.measureText("xnuvwz").actualBoundingBoxAscent : m.actualBoundingBoxAscent * scale;
    const capsLow = m.fontBoundingBoxAscent - ink2;
    return rect.top + (rect.height - font) / 2 + capsLow;
  };
  var clipOf = (el2) => {
    for (let up = el2.parentElement; up && up !== document.body; up = up.parentElement) {
      const style = getComputedStyle(up);
      if (style.overflowX !== "visible" || style.overflowY !== "visible") {
        return up;
      }
    }
    return null;
  };
  var survey = (near = scrollY) => {
    const next = [];
    const skip = SKIP();
    const far = host.reach * innerHeight;
    const close = (box2) => box2.bottom > -far && box2.top < innerHeight + far || Math.abs(box2.top + scrollY - near) < far;
    for (const el2 of document.querySelectorAll(host.surface)) {
      if (far) {
        const box2 = el2.getBoundingClientRect();
        if (box2.width < 46 || !box2.height || !close(box2)) {
          continue;
        }
      }
      const film2 = Boolean(host.film) && el2.matches(host.film);
      if ((film2 ? el2.parentElement : el2).closest(skip)) {
        continue;
      }
      const style = getComputedStyle(el2);
      const picture = host.pictures && !film2 && el2.offsetWidth >= 120 && el2.offsetHeight >= 70 && el2.matches(host.breaks);
      if (style.display === "inline" && !picture || style.display === "contents" || style.visibility === "hidden") {
        continue;
      }
      const border = film2 || picture || parseFloat(style.borderTopWidth) >= 1 && style.borderTopStyle !== "none" && !/, 0\)$|transparent/.test(style.borderTopColor);
      const painted = !/, 0\)$|transparent/.test(style.backgroundColor) || style.backgroundImage.includes("gradient");
      const filled = !film2 && !border && painted && (el2.matches("a, button, [role=button], input[type=submit], summary") || el2.offsetWidth < document.documentElement.clientWidth * 0.9 && el2.offsetHeight < 640 && el2.offsetHeight > 24);
      const heading = el2.matches("h1, h2, h3, h4") && style.textTransform !== "uppercase";
      const text = !border && !filled && el2.matches(TEXTS) && [...el2.childNodes].some((node) => node.nodeType === 3 && node.data.trim().length > 2);
      if (border || filled || text) {
        next.push({ el: el2, text, heading: text && heading, radius: film2 ? 12 : border || filled ? Math.min(24, parseFloat(style.borderTopLeftRadius) || 0) : 0, clip: clipOf(el2) });
      }
    }
    found = next;
  };
  var firstLine = (el2) => {
    const range = document.createRange();
    range.selectNodeContents(el2);
    const rects = [...range.getClientRects()].filter((rect) => rect.width > 4 && rect.height > 6);
    if (!rects.length) {
      return null;
    }
    const top = Math.min(...rects.map((rect) => rect.top));
    const line = rects.filter((rect) => rect.top < top + rect.height * 0.5);
    const tallest = line.reduce((a, b) => b.height > a.height ? b : a);
    const ink2 = inkTop(el2, tallest);
    return { left: Math.min(...line.map((r) => r.left)), right: Math.max(...line.map((r) => r.right)), top: Number.isFinite(ink2) ? ink2 : tallest.top + tallest.height * 0.2 };
  };
  var measure = (item) => {
    const { el: el2, text, heading, radius, clip } = item;
    if (!el2.isConnected || el2.closest("[data-monster-broken]") || el2.checkVisibility && !el2.checkVisibility({ opacityProperty: true, visibilityProperty: true })) {
      return null;
    }
    const box2 = el2.getBoundingClientRect();
    if (!box2.width || !box2.height) {
      return null;
    }
    const line = text ? firstLine(el2) : { left: box2.left + radius, right: box2.right - radius, top: box2.top };
    if (!line) {
      return null;
    }
    let { left, right } = line;
    if (clip) {
      const frame = clip.getBoundingClientRect();
      if (line.top < frame.top - 1 || line.top > frame.bottom) {
        return null;
      }
      left = Math.max(left, frame.left);
      right = Math.min(right, frame.right);
    }
    left = Math.max(left, MARGIN);
    right = Math.min(right, document.documentElement.clientWidth - MARGIN);
    return right - left < 46 ? null : { el: el2, text, heading, left: left + scrollX, right: right + scrollX, y: line.top + scrollY, tall: box2.height };
  };
  var ledges = (from, to, landing = false) => {
    const list = [];
    for (const item of found) {
      if (item.heading && !landing) {
        continue;
      }
      const top = item.el.getBoundingClientRect().top + scrollY;
      if (top > from - 40 && top < to + 10) {
        const ledge2 = measure(item);
        if (ledge2 && ledge2.y >= from && ledge2.y <= to) {
          list.push(ledge2);
        }
      }
    }
    return list;
  };
  var again = (ledge2) => {
    const item = ledge2 && found.find((one) => one.el === ledge2.el);
    return item ? measure(item) : null;
  };
  var floor = () => host.bottom() + scrollY - 6;

  // src/drawing.js
  var drawing_default = `<svg viewBox="0 0 64 64" width="56" height="56">
<g class="m-puff"><circle cx="20" cy="60" r="5"/><circle cx="44" cy="60" r="5"/><circle cx="26" cy="61" r="4"/><circle cx="38" cy="61" r="4"/><circle cx="14" cy="61" r="3"/><circle cx="50" cy="61" r="3"/></g><g class="m-all">
<g class="m-leg m-leg-a"><path d="M25 46v11"/><ellipse cx="23.5" cy="59" rx="6" ry="3.2"/></g>
<g class="m-leg m-leg-b"><path d="M39 46v11"/><ellipse cx="40.5" cy="59" rx="6" ry="3.2"/></g>
<g class="m-body">
<g class="m-hand m-hand-a"><path d="M14 35Q3 20 8 0"/><circle cx="8.5" cy="-2.5" r="4"/></g><g class="m-hand m-hand-b"><path d="M50 35Q61 20 56 0"/><circle cx="55.5" cy="-2.5" r="4"/></g>
<g class="m-arm m-arm-a"><path d="M13.5 36q-5 4-5.5 10"/><circle cx="8" cy="46.5" r="3.2"/></g>
<path class="m-horn" d="M20 14Q13 10 14.5 2.5q7 2.5 10.5 9zM44 14q7-4 5.5-11.5-7 2.5-10.5 9z"/>
<path class="m-fur" d="M32 7.5l3 2.3 3.8-1.2 1.7 3.2 4.2.6.3 3.9 3.6 2.2-.9 3.7 2.8 3.2-2 3.2 2.3 3.9-2.7 2.6 1.3 4.2-3.2 1.8-.2 4.2-3.9.6-1.7 3.7-3.9-.7-2.7 2.8-1.8-1.6-1.8 1.6-2.7-2.8-3.9.7-1.7-3.7-3.9-.6-.2-4.2-3.2-1.8 1.3-4.2-2.7-2.6 2.3-3.9-2-3.2 2.8-3.2-.9-3.7 3.6-2.2.3-3.9 4.2-.6 1.7-3.2 3.8 1.2z"/>
<ellipse class="m-belly" cx="32" cy="42" rx="10.5" ry="8"/>
<g class="m-face">
<g class="m-eyes"><ellipse class="m-white" cx="24.5" cy="25" rx="6.8" ry="7.6"/><ellipse class="m-white" cx="39.5" cy="25" rx="6.8" ry="7.6"/>
<g class="m-gaze"><g class="m-pupils"><circle cx="25.5" cy="26" r="3.5"/><circle cx="38.5" cy="26" r="3.5"/><circle class="m-spark" cx="26.8" cy="24.5" r="1.2"/><circle class="m-spark" cx="39.8" cy="24.5" r="1.2"/></g></g></g>
<path class="m-lids" d="M17 25.5a7.5 8.3 0 0 1 15 0zM32 25.5a7.5 8.3 0 0 1 15 0z"/>
<ellipse class="m-wink-lid" cx="39.5" cy="25" rx="7.6" ry="8.4"/><path class="m-wink" d="M33.5 25.5q6 4 12 0"/><g class="m-cheeks"><circle cx="18" cy="34.5" r="3.6"/><circle cx="46" cy="34.5" r="3.6"/></g>
<g class="m-goggles"><path d="M10.500 23.5h43" stroke="#5A3A22" stroke-width="3.5"/><circle cx="24.5" cy="25" r="8.6"/><circle cx="39.5" cy="25" r="8.6"/><path d="M20 21.5l3-2.5M35 21.5l3-2.5" stroke="#FFF" stroke-width="1.6" stroke-linecap="round"/></g>
<path class="m-shut" d="M18.5 26q6 4.5 12 0M33.5 26q6 4.5 12 0"/>
<path class="m-brows" d="M17.5 16.5l11.5 6M46.5 16.5l-11.5 6"/>
<path class="m-smile" d="M27 36q5 4.5 10 0"/><path class="m-tooth" d="M33.2 38l3-1 -.3 3.3z"/>
<ellipse class="m-shout" cx="32" cy="38" rx="3.6" ry="4.2"/><path class="m-flat" d="M27 37.5h10"/><path class="m-grim" d="M27 39q5-4 10 0"/></g>
<g class="m-wear m-santa"><path d="M16 15Q21 2 34 2.5q11 .8 17 10l-3.2 2.4q-3.6-5.3-9-6.4 3.2 3.4 3.7 7.5z" fill="#D62828" stroke="#12161C" stroke-width="1"/><path d="M15.5 15.5q16.5-5 32.5 0" stroke="#FFF" stroke-width="4.6" stroke-linecap="round" fill="none"/><circle cx="50" cy="14.5" r="3.4" fill="#FFF" stroke="#D9DDE3" stroke-width=".8"/></g>
<g class="m-wear m-shades"><path d="M15 23h34" stroke="#12161C" stroke-width="2"/><path d="M16.5 21.5h14v4.5q-.5 5-7 5t-7-5zM33.5 21.5h14v4.5q-.5 5-7 5t-7-5z" fill="#12161C"/><path d="M19 23.6l3.5-.1M36 23.6l3.5-.1" stroke="#FFF" stroke-width="1.3" stroke-linecap="round" opacity=".7"/></g>
<g class="m-wear m-party"><path d="M25 11L32 -9 39 11z" fill="#FFC23D" stroke="#12161C" stroke-width="1"/><path d="M27.6 3.4l7 2.2M29.6 -2.4l4.6 1.4" stroke="#F0406C" stroke-width="2.2"/><circle cx="32" cy="-9.5" r="2.8" fill="#2BB673"/><path d="M27 11.5q5 -2.4 10 0" stroke="#12161C" stroke-width="1" fill="none"/></g>
<g class="m-wear m-crown"><path d="M21 13.5l-1.5-11 6.2 5.6L32 -.5l6.3 8.6 6.2-5.6-1.5 11z" fill="#FFCB2E" stroke="#B8860B" stroke-width="1" stroke-linejoin="round"/><circle cx="32" cy="9.5" r="1.8" fill="#F0406C"/><circle cx="25.5" cy="10.5" r="1.3" fill="#2B8CF0"/><circle cx="38.5" cy="10.5" r="1.3" fill="#2B8CF0"/></g>
<g class="m-wear m-bowtie"><path d="M32 44.5l-8.5-4.5v9zM32 44.5l8.5-4.5v9z" fill="#F0406C" stroke="#12161C" stroke-width="1" stroke-linejoin="round"/><rect x="29.6" y="42.2" width="4.8" height="4.6" rx="1.4" fill="#C2185B" stroke="#12161C" stroke-width="1"/></g>
<g class="m-wear m-scarf" transform="translate(0 2.5)"><path d="M18.5 38.5q13.5 6 27 0l.8 5q-14.3 6.5-28.6 0z" fill="#E53935" stroke="#12161C" stroke-width="1"/><path d="M38 43.5l2 12 5-1.5-2.4-11.5z" fill="#E53935" stroke="#12161C" stroke-width="1"/><path d="M24 40.6v4.8M30 41.8v4.8M36 41.8v4.8M40 55l4.6-1.4" stroke="#FFF" stroke-width="1.6"/></g>
<g class="m-prop m-coil"><ellipse cx="32" cy="48" rx="10" ry="6.5" fill="none" stroke="#8A5A34" stroke-width="2.4"/><ellipse cx="32" cy="48" rx="7" ry="4.4" fill="none" stroke="#A97448" stroke-width="2"/><path d="M41 50q4 4 2 8" fill="none" stroke="#8A5A34" stroke-width="2.2" stroke-linecap="round"/></g><g class="m-prop m-gadget"><rect x="17.5" y="40.5" width="29" height="15.5" rx="5" fill="#2A2F3A" stroke="#12161C"/><rect class="m-screen" x="24.5" y="43" width="15" height="10.5" rx="1.5"/><path d="M21 46.2v4M19 48.2h4" stroke="#F3F4EF" stroke-width="1.5"/><circle cx="43" cy="46.5" r="1.3" fill="#FFC95C"/><circle cx="43" cy="50.5" r="1.3" fill="#FF6B5E"/><circle class="m-thumb-a" cx="18" cy="51" r="3.3"/><circle class="m-thumb-b" cx="46" cy="51" r="3.3"/></g>
<g class="m-prop m-book"><path d="M32 43.5q-7-3.5-14.5-1v13q7.5-2.5 14.5 1 7-3.5 14.5-1v-13q-7.5-2.5-14.5 1z" fill="#FF8A3D" stroke="#B4541A" stroke-linejoin="round"/><path d="M19 41.2q6.5-2 13 1.2 6.5-3.2 13-1.2" fill="none" stroke="#FFF" stroke-width="2"/><path d="M32 43.5v13" stroke="#B4541A"/><path d="M21.5 47.5q4-.8 7 .5M35.5 48q3-1.3 7-.5" fill="none" stroke="#FFE3CC" stroke-width="1.4" stroke-linecap="round"/><path class="m-page" d="M32 42.5q5-3.5 12-1.5l-1-5q-6-2-11 2z" fill="#FFF" stroke="#C9CDD4" stroke-width=".6"/><circle class="m-thumb-a" cx="17.5" cy="50" r="3.3"/><circle class="m-thumb-b" cx="46.5" cy="50" r="3.3"/></g>
<g class="m-arm m-arm-b"><path d="M50.5 36q5 4 5.5 10"/><circle cx="56" cy="46.5" r="3.2"/></g>
</g>
<g class="m-sweat"><path d="M7 20q-3 4 0 5.5 3-1.5 0-5.5zM57 16q-3 4 0 5.5 3-1.5 0-5.5z"/></g>
<g class="m-dust"><circle cx="12" cy="54" r="2.6"/><circle cx="52" cy="50" r="2.2"/><circle cx="17" cy="44" r="1.8"/><circle cx="48" cy="57" r="2.8"/></g>
</g><path class="m-heart" d="M44 34q-9-6-6-11 3-3.5 6 .5 3-4 6-.5 3 5-6 11z"/><g class="m-zzz"><text x="46" y="10">z</text><text x="46" y="10">z</text><text x="46" y="10">z</text></g></svg>`.replace(/\n/g, "");

  // src/toy.js
  var STIFF = 900;
  var DAMP = 8;
  var push = 0;
  var speed = 0;
  var angle = 0;
  var turning = false;
  var spin = 0;
  var looping = false;
  var last = null;
  var parts = () => {
    const now = host.toy();
    last = now ?? last;
    return now;
  };
  var button = () => (parts() ?? last)?.button;
  var mark = () => last?.mark;
  var place = () => {
    const now = parts();
    if (!now) {
      return null;
    }
    const box2 = now.frame.getBoundingClientRect();
    return box2.width ? { x: box2.left + box2.width / 2 + scrollX, y: box2.top + scrollY, r: box2.height / 2, folded: box2.width < box2.height + 12 } : null;
  };
  var pressed = () => push;
  var rising = () => speed < 0 && push <= 0.5;
  var tidy = (one) => {
    one.style.transform = one.style.transformOrigin = one.style.transition = "";
    if (mark()) {
      mark().style.transform = "";
    }
  };
  var loop = (before) => requestAnimationFrame((now) => {
    const one = button();
    if (!one) {
      looping = false;
      return;
    }
    for (let left = Math.min(0.05, Math.max(0, (now - before) / 1e3)); left > 0; left -= 4e-3) {
      const dt = Math.min(left, 4e-3);
      speed += (-STIFF * push - DAMP * speed) * dt;
      push += speed * dt;
    }
    const frame = Math.min(0.05, Math.max(0, (now - before) / 1e3));
    if (!turning && spin) {
      angle += spin * frame;
      spin *= Math.exp(-1.4 * frame);
      if (Math.abs(spin) < 80) {
        spin = 0;
      }
    }
    if (!turning && !spin && angle) {
      const upright = Math.round(angle / 360) * 360;
      angle += (upright - angle) * 0.12;
      if (Math.abs(upright - angle) < 0.5) {
        angle = 0;
      }
    }
    if (!turning && !spin && !angle && Math.abs(push) < 0.1 && Math.abs(speed) < 4) {
      push = speed = 0;
      looping = false;
      one.style.borderRadius = "";
      one.style.transform = "";
      setTimeout(() => looping || tidy(one), 350);
      return;
    }
    one.style.transform = `translateY(${push.toFixed(2)}px) scale(${(1 + push * 5e-3).toFixed(4)}, ${(1 - push * 0.012).toFixed(4)})`;
    if (mark()) {
      mark().style.transform = angle ? `rotate(${angle.toFixed(1)}deg)` : "";
    }
    loop(now);
  });
  var wake = () => {
    if (looping) {
      return;
    }
    looping = true;
    const one = button();
    one.style.transition = "border-radius .3s ease, box-shadow .18s ease";
    one.style.transformOrigin = "50% 100%";
    loop(performance.now());
  };
  var hit = (fall2) => {
    speed += fall2 * 0.4;
    wake();
  };
  var turn = (by, r) => {
    turning = true;
    angle -= by / r * (180 / Math.PI);
    wake();
    button().style.borderRadius = "50%";
  };
  var rest = (by = 0, r = 22) => {
    turning = false;
    spin = -(by / Math.max(10, r)) * (180 / Math.PI);
    if (Math.abs(spin) >= 80) {
      wake();
      button().style.borderRadius = "50%";
    }
  };

  // src/rope.js
  var rope = null;
  var lay = (hook, hand2) => {
    const dx = hand2.x - hook.x;
    const dy = hand2.y - hook.y;
    rope.style.height = `${Math.hypot(dx, dy).toFixed(1)}px`;
    rope.style.transform = `translate(${hook.x.toFixed(1)}px, ${hook.y.toFixed(1)}px) rotate(${(-Math.atan2(dx, dy) * 180 / Math.PI).toFixed(2)}deg)`;
  };
  var cast = (layer2, hand2, to, part) => {
    if (!rope) {
      rope = document.createElement("div");
      rope.className = "monster-rope";
      rope.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24"><path d="M12 22V8M12 8q0-5-7-4-3 1-2 6M12 8q0-5 7-4 3 1 2 6"/></svg>';
      layer2.prepend(rope);
    }
    const out = 1 - (1 - part) ** 2;
    lay({ x: hand2.x + (to.x - hand2.x) * out, y: hand2.y + (to.y - hand2.y) * out - Math.sin(part * Math.PI) * 26 }, hand2);
  };
  var away = () => {
    const old = rope;
    rope = null;
    if (old) {
      old.style.transition = "height .35s ease-in, opacity .2s .25s";
      old.style.height = "0px";
      old.style.opacity = 0;
      setTimeout(() => old.remove(), 500);
    }
  };

  // src/plane.js
  var BACK = `<svg viewBox="0 0 190 130" width="190" height="130"><path class="p-scarf" d="M58 66q-14-9-25-2t-24-3q4 9 12 10 14 2 22-2t15 2z"/><path class="p-body" d="M5 70L1 45q11-4 22 22z"/><path d="M106 38v50M146 38v50M106 88l40-50" class="p-strut"/></svg>`;
  var FRONT = `<svg viewBox="0 0 190 130" width="190" height="130"><g class="p-fist"><path d="M82 70q9-6 7-24" stroke="#12161C" stroke-width="8"/><path d="M82 70q9-6 7-24" stroke="#4354DB" stroke-width="5.5"/><circle cx="89" cy="42" r="6" fill="#4354DB" stroke="#12161C" stroke-width="1.3"/><path d="M86.5 40v4M89 39.5v4M91.5 40v4" stroke="#12161C"/></g><path class="p-strut" d="M118 92l7 14M136 92l-7 14"/><circle class="p-wheel" cx="127" cy="107" r="8.5"/><circle cx="127" cy="107" r="3" fill="#A9AFB8"/>
<path class="p-body" d="M5 66l38 4q4 8 25 8t27-8h55q16 1 16 12t-16 12H72L9 76z"/><path d="M148 70q18 1 18 12t-18 12q5-12 0-24z" fill="#3A404C" stroke="#12161C" stroke-width="1.5"/>
<path d="M78 80l10-1 1 9-10 1z" fill="#FFC95C" stroke="#12161C" stroke-dasharray="2 1.5"/><path d="M20 72l14 2M24 78l12 2" stroke="#8E2A1E" stroke-width="1.5" stroke-linecap="round"/>
<rect class="p-wing" x="96" y="31" width="62" height="7" rx="3.5"/><rect class="p-wing" x="94" y="86" width="62" height="7" rx="3.5"/><circle cx="168" cy="82" r="3.5" fill="#12161C"/><ellipse class="p-prop" cx="171" cy="82" rx="2.5" ry="25"/>
<g class="p-smoke"><circle cx="140" cy="66" r="4"/><circle cx="140" cy="66" r="4"/><circle cx="140" cy="66" r="4"/><circle cx="140" cy="66" r="4"/></g></svg>`;
  var fly = (layer2, from) => {
    const plane = document.createElement("div");
    const right = from ? -from : Math.random() < 0.5 ? 1 : -1;
    const span = document.documentElement.clientWidth + 240;
    const time = 5.5 + span / 1100;
    const base = innerHeight * (0.22 + Math.random() * 0.25);
    const stall = 0.35 + Math.random() * 0.3;
    plane.className = "monster-plane";
    plane.dataset.plane = "";
    plane.style.setProperty("--way", right);
    plane.innerHTML = `${BACK}<div class="monster" data-state="pilot">${drawing_default}<b class="monster-words"><i>#@%&amp;*!</i></b></div>${FRONT}`;
    layer2.append(plane);
    const pilot = plane.querySelector(".monster");
    const height = (t2) => base + 24 * Math.sin(t2 * 2.1) + 9 * Math.sin(t2 * 5.3) + Math.min(90, innerHeight * 0.12) * Math.exp(-(((t2 / time - stall) / 0.07) ** 2));
    let t = 0;
    let last3 = performance.now();
    const step = (now) => {
      t += Math.min(0.05, (now - last3) / 1e3);
      last3 = now;
      const part = t / time;
      if (part >= 1) {
        plane.remove();
        return;
      }
      const x2 = (right > 0 ? part : 1 - part) * span - 215;
      const climb2 = (height(t + 0.05) - height(t - 0.05)) / 0.1;
      const tilt2 = Math.atan2(climb2, span / time) * (180 / Math.PI) * 0.7 + 3 * Math.sin(t * 8);
      plane.style.transform = `translate3d(${x2.toFixed(1)}px, ${height(t).toFixed(1)}px, 0) scaleX(${right}) rotate(${tilt2.toFixed(1)}deg)`;
      const state2 = part > 0.2 && part < 0.88 ? "curse" : "pilot";
      if (pilot.dataset.state !== state2) {
        pilot.dataset.state = state2;
      }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  // src/break.js
  var between = (low, high) => low + Math.random() * (high - low);
  var clamp = (value, low, high) => Math.min(high, Math.max(low, value));
  var breaks = (el2) => Boolean(el2?.matches(host.breaks));
  var numberOf = (el2) => [...document.querySelectorAll(host.breaks)].indexOf(el2);
  var shake = (el2) => el2.animate(
    [{ transform: "none" }, { transform: "translate(-2px, 1px) rotate(-0.35deg)" }, { transform: "translate(2px, -1px) rotate(0.35deg)" }],
    { duration: 90, iterations: 12, direction: "alternate" }
  );
  var ragged = (w, h) => {
    const points = [];
    const count = Math.round(between(20, 28));
    for (let n = 0; n < count; n += 1) {
      const turn2 = (n + between(-0.3, 0.3)) / count * Math.PI * 2;
      const reach = n % 2 ? between(0.62, 0.8) : between(0.85, 1.05);
      points.push([w / 2 + Math.cos(turn2) * w * 0.4 * reach, h / 2 + Math.sin(turn2) * h * 0.4 * reach]);
    }
    return points;
  };
  var crack = (x2, y2, turn2, width2, long, depth, out) => {
    let left = long;
    while (left > 0 && width2 > 0.25) {
      const step = between(5, 13);
      turn2 += between(-0.45, 0.45);
      const nx = x2 + Math.cos(turn2) * step;
      const ny = y2 + Math.sin(turn2) * step;
      out.push(`<path d="M${x2.toFixed(1)} ${y2.toFixed(1)}L${nx.toFixed(1)} ${ny.toFixed(1)}" stroke-width="${width2.toFixed(2)}"/>`);
      if (depth < 2 && Math.random() < 0.16) {
        crack(nx, ny, turn2 + (Math.random() < 0.5 ? -1 : 1) * between(0.45, 0.9), width2 * 0.6, left * between(0.35, 0.6), depth + 1, out);
      }
      x2 = nx;
      y2 = ny;
      width2 *= 0.9;
      left -= step;
    }
  };
  var cracks = (shape, w, h, pad) => {
    const out = [];
    shape.forEach(([x2, y2], n) => {
      if (n % 2 || Math.random() < 0.25) {
        return;
      }
      const turn2 = Math.atan2(y2 - h / 2, x2 - w / 2);
      crack(x2 + pad, y2 + pad, turn2, between(1.4, 2.2), between(30, Math.min(150, Math.max(w, h) * 0.45)), 0, out);
    });
    for (let n = 0; n < 4; n += 1) {
      const [x2, y2] = shape[Math.floor(Math.random() * shape.length)];
      crack(x2 + pad, y2 + pad, Math.atan2(y2 - h / 2, x2 - w / 2) + between(-1.2, 1.2), 0.8, between(15, 40), 1, out);
    }
    const rim = shape.map(([x2, y2], n) => `${n ? "L" : "M"}${(x2 + pad).toFixed(1)} ${(y2 + pad).toFixed(1)}`).join("") + "Z";
    return `<path class="monster-rim" d="${rim}"/>${out.join("")}`;
  };
  var spark = (hole) => {
    const box2 = hole.getBoundingClientRect();
    if (box2.bottom < 0 || box2.top > innerHeight) {
      return;
    }
    const at = Math.random() < 0.5 ? { x: between(0, box2.width), y: Math.random() < 0.5 ? 0 : box2.height } : { x: Math.random() < 0.5 ? 0 : box2.width, y: between(0, box2.height) };
    for (let n = 0; n < 6; n += 1) {
      const bit = document.createElement("i");
      bit.className = "monster-spark";
      bit.style.left = `${at.x}px`;
      bit.style.top = `${at.y}px`;
      hole.append(bit);
      const dx = between(-34, 34);
      const dy = between(-30, 26);
      bit.animate(
        [{ transform: "translate(0, 0) scale(1)", opacity: 1 }, { transform: `translate(${dx}px, ${dy + 30}px) scale(0.3)`, opacity: 0 }],
        { duration: between(380, 700), easing: "cubic-bezier(.2,.7,.5,1)" }
      ).onfinish = () => bit.remove();
    }
  };
  var VOID = /^(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/i;
  var tidy2 = (html) => html.replace(/="([^"]{44})[^"]{4,}"/g, '="$1…"').replace(/\s+/g, " ");
  var lines = (html, depth = 0) => {
    const out = [];
    for (const bit of tidy2(html).match(/<[^>]+>|[^<]+/g) ?? []) {
      if (bit.startsWith("</")) {
        depth = Math.max(0, depth - 1);
        out.push({ depth, text: bit });
      } else if (bit.startsWith("<")) {
        out.push({ depth, text: bit });
        const name = bit.slice(1).split(/[\s/>]/)[0];
        if (!bit.startsWith("<!") && !bit.endsWith("/>") && !VOID.test(name)) {
          depth += 1;
        }
      } else if (bit.trim()) {
        const text = bit.trim();
        out.push({ depth, text: text.length > 70 ? `${text.slice(0, 68)}…` : text });
      }
    }
    return out;
  };
  var listing = (el2) => {
    let host2 = el2.parentElement;
    for (let up = 0; host2?.parentElement && up < 6 && lines(host2.outerHTML).length < 60; up += 1) {
      host2 = host2.parentElement;
    }
    if (!host2) {
      return { rows: lines(el2.outerHTML), error: 0 };
    }
    const route = [];
    for (let at = el2; at !== host2; at = at.parentElement) {
      route.unshift([...at.parentElement.children].indexOf(at));
    }
    const twin = host2.cloneNode(true);
    const spot = route.reduce((at, n) => at?.children[n], twin);
    spot?.replaceWith(document.createComment("monster"));
    const [before, after = ""] = twin.outerHTML.split("<!--monster-->");
    const head = lines(before).slice(-18);
    const last3 = head[head.length - 1];
    const depth = last3 ? last3.depth + (last3.text.startsWith("<") && !last3.text.startsWith("</") ? 1 : 0) : 0;
    const own2 = lines(el2.outerHTML, depth).slice(0, 24);
    const tail = lines(after, depth).slice(0, 30);
    const diag = { depth, text: "Uncaught TypeError: Cannot read properties of undefined (reading 'panel')", diag: true };
    return { rows: [...head, own2[0], diag, ...own2.slice(1), ...tail], error: head.length };
  };
  var INK = { bg: "#0D1117", gutter: "#3B4250", tag: "#7EE787", attr: "#79C0FF", value: "#A5D6FF", mark: "#8B949E", text: "#C9D1D9", red: "#F85149" };
  var ROT = "▓▒░█�#";
  var LINE = 16;
  var paint = (g, text, x2, y2) => {
    const put = (part, colour) => {
      g.fillStyle = colour;
      g.fillText(part, x2, y2);
      x2 += g.measureText(part).width;
    };
    if (!text.startsWith("<")) {
      put(text, INK.text);
      return;
    }
    const tag = text.match(/^(<\/?!?)([\w-]*)(.*?)(\/?>)?$/) ?? [];
    put(tag[1] ?? "<", INK.mark);
    put(tag[2] ?? "", INK.tag);
    for (const bit of (tag[3] ?? "").match(/\s+|[^\s=]+="[^"]*"|[^\s=]+=?[^\s]*/g) ?? []) {
      const pair = bit.match(/^([^\s=]+)=("[^"]*")$/);
      if (pair) {
        put(pair[1], INK.attr);
        put("=", INK.mark);
        put(pair[2], INK.value);
      } else {
        put(bit, /^\s/.test(bit) ? INK.mark : INK.attr);
      }
    }
    put(tag[4] ?? "", INK.mark);
  };
  var source = (canvas, el2) => {
    const g = canvas.getContext("2d");
    const scale = Math.min(2, devicePixelRatio || 1);
    const base = document.createElement("canvas");
    const b = base.getContext("2d");
    const { rows, error } = listing(el2);
    const first = 120 + Math.floor(Math.random() * 300);
    let shift = 0;
    let tear = 0;
    let frame = 0;
    const render = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      base.width = canvas.width;
      base.height = canvas.height;
      b.setTransform(scale, 0, 0, scale, 0, 0);
      b.fillStyle = INK.bg;
      b.fillRect(0, 0, w, h);
      b.font = `12px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
      b.textBaseline = "middle";
      const left = w * 0.13;
      const top = h / 2 - (error + shift) * LINE;
      const from = Math.max(0, Math.floor(-top / LINE) - 1);
      for (let n = from; n < rows.length && top + n * LINE < h + LINE; n += 1) {
        const y2 = top + n * LINE + LINE / 2;
        if (n === error) {
          b.fillStyle = "rgba(248, 81, 73, 0.18)";
          b.fillRect(0, y2 - LINE / 2, w, LINE);
        }
        if (rows[n].diag) {
          b.fillStyle = "rgba(248, 81, 73, 0.1)";
          b.fillRect(0, y2 - LINE / 2, w, LINE);
          b.fillStyle = INK.red;
          b.fillText(`✖ ${rows[n].text}`, left + 40 + rows[n].depth * 14, y2);
          continue;
        }
        const number = n > error ? n - 1 : n;
        b.fillStyle = n === error ? INK.red : INK.gutter;
        b.fillText(n === error ? " ✖" : String(first + number).padStart(4), left, y2);
        const x2 = left + 40 + rows[n].depth * 14;
        paint(b, rows[n].text, x2, y2);
        if (n === error) {
          b.strokeStyle = INK.red;
          b.lineWidth = 1;
          b.beginPath();
          const end3 = Math.min(w - 8, x2 + b.measureText(rows[n].text).width);
          for (let at = x2; at < end3; at += 3) {
            b.lineTo(at, y2 + 7 + ((at - x2) / 3 % 2 ? -1.2 : 1.2));
          }
          b.stroke();
        }
      }
      b.fillStyle = "rgba(0, 0, 0, 0.18)";
      for (let y2 = 0; y2 < h; y2 += 3) {
        b.fillRect(0, y2, w, 1);
      }
    };
    const fit = () => {
      canvas.width = Math.round(canvas.clientWidth * scale);
      canvas.height = Math.round(canvas.clientHeight * scale);
      g.setTransform(1, 0, 0, 1, 0, 0);
      render();
    };
    fit();
    return {
      fit,
      draw() {
        frame += 1;
        const W = canvas.width;
        const H = canvas.height;
        if (Math.random() < 0.08) {
          const row = rows[clamp(error + shift + Math.round(between(-7, 7)), 0, rows.length - 1)];
          const at = Math.floor(Math.random() * row.text.length);
          if (!row.diag && row.text[at] !== " ") {
            row.text = row.text.slice(0, at) + ROT[Math.floor(Math.random() * ROT.length)] + row.text.slice(at + 1);
            render();
          }
        }
        if (Math.random() < 0.012) {
          shift = shift ? 0 : Math.round(between(-3, 3));
          render();
        }
        g.drawImage(base, 0, 0);
        if (!tear && Math.random() < 0.06) {
          tear = Math.round(between(2, 6));
        }
        if (tear) {
          tear -= 1;
          for (let n = Math.round(between(1, 3)); n > 0; n -= 1) {
            const y2 = Math.floor(Math.random() * (H - 2));
            const tall = Math.min(H - y2, between(4, 26) * scale);
            const dx = between(-22, 22) * scale;
            g.drawImage(base, 0, y2, W, tall, dx, y2, W, tall);
            g.fillStyle = "rgba(255, 59, 107, 0.35)";
            g.fillRect(dx > 0 ? 0 : W + dx, y2, Math.abs(dx), tall);
            g.fillStyle = "rgba(56, 225, 255, 0.5)";
            g.fillRect(0, y2, W, scale);
          }
        }
        if (Math.random() < 0.03) {
          g.fillStyle = `rgba(0, 0, 0, ${between(0.25, 0.6).toFixed(2)})`;
          g.fillRect(0, 0, W, H);
        }
        if (frame % 14 < 7) {
          const line = rows[error];
          g.save();
          g.setTransform(scale, 0, 0, scale, 0, 0);
          b.font = `12px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
          const x2 = canvas.clientWidth * 0.13 + 40 + line.depth * 14 + b.measureText(line.text).width + 2;
          g.fillStyle = INK.text;
          g.fillRect(Math.min(x2, canvas.clientWidth - 10), canvas.clientHeight / 2 - shift * LINE + LINE / 2 - 6, 7, 13);
          g.restore();
        }
      }
    };
  };
  var copy = (el2, box2) => {
    const piece = el2.matches("video") ? document.createElement("div") : el2.cloneNode(true);
    const films = el2.matches("video") ? [el2] : [...el2.querySelectorAll("video")];
    const copies = el2.matches("video") ? [null] : [...piece.querySelectorAll("video")];
    films.forEach((film2, n) => {
      const at = film2.getBoundingClientRect();
      let still;
      if (film2.readyState >= 2) {
        still = document.createElement("canvas");
        still.width = Math.max(1, Math.round(at.width));
        still.height = Math.max(1, Math.round(at.height));
        try {
          still.getContext("2d").drawImage(film2, 0, 0, still.width, still.height);
        } catch (e) {
        }
      } else {
        still = document.createElement("img");
        still.src = film2.poster || film2.dataset.poster || "";
        still.alt = "";
        still.style.objectFit = "cover";
      }
      Object.assign(still.style, { display: "block", width: `${at.width}px`, height: `${at.height}px` });
      if (copies[n]) {
        copies[n].replaceWith(still);
      } else {
        piece.append(still);
      }
    });
    piece.querySelectorAll("[id]").forEach((one) => one.removeAttribute("id"));
    piece.removeAttribute("id");
    piece.setAttribute("aria-hidden", "true");
    delete piece.dataset.monsterBroken;
    const look = getComputedStyle(el2);
    piece.classList.add("monster-piece");
    Object.assign(piece.style, {
      position: "absolute",
      left: `${box2.left + scrollX}px`,
      top: `${box2.top + scrollY}px`,
      width: `${box2.width}px`,
      height: `${box2.height}px`,
      margin: "0",
      boxSizing: "border-box",
      borderRadius: look.borderRadius,
      boxShadow: look.boxShadow,
      background: look.background,
      overflow: "hidden",
      visibility: "visible",
      transformOrigin: "50% 30%"
    });
    return piece;
  };
  var crumble = (el2, layer2, mended = null) => {
    const box2 = el2.getBoundingClientRect();
    el2.dataset.monsterBroken = "";
    (el2.matches("video") ? [el2] : [...el2.querySelectorAll("video")]).forEach((one) => one.pause());
    const hole = document.createElement("div");
    hole.className = "monster-hole";
    hole.dataset.monsterHole = "";
    const pad = 160;
    const shape = ragged(box2.width, box2.height);
    hole.innerHTML = `<canvas></canvas><svg class="monster-cracks" width="${box2.width + pad * 2}" height="${box2.height + pad * 2}" style="left:-${pad}px;top:-${pad}px">${cracks(shape, box2.width, box2.height, pad)}</svg>`;
    const place3 = (rect) => {
      Object.assign(hole.style, { left: `${rect.left + scrollX}px`, top: `${rect.top + scrollY}px`, width: `${rect.width}px`, height: `${rect.height}px` });
    };
    place3(box2);
    const canvas = hole.firstElementChild;
    canvas.style.clipPath = `polygon(${shape.map(([x2, y2]) => `${x2.toFixed(1)}px ${y2.toFixed(1)}px`).join(",")})`;
    layer2.append(hole);
    const rain = source(canvas, el2);
    hole.animate([{ opacity: 0, transform: "scale(0.97)" }, { opacity: 1, transform: "none" }], { duration: 260, easing: "ease-out" });
    const piece = copy(el2, box2);
    layer2.append(piece);
    el2.style.visibility = "hidden";
    const drop = piece.animate([
      { transform: "none", opacity: 1 },
      { transform: `translateY(${Math.round(innerHeight * 0.35)}px) rotate(${between(-9, 9).toFixed(1)}deg)`, opacity: 1, offset: 0.55 },
      { transform: `translateY(${Math.round(innerHeight + box2.height)}px) rotate(${between(-22, 22).toFixed(1)}deg)`, opacity: 0 }
    ], { duration: 1500, easing: "cubic-bezier(.5,0,.9,.55)", fill: "forwards" });
    let fallen = false;
    drop.onfinish = () => {
      piece.remove();
      fallen = true;
    };
    if (host.mend) {
      setTimeout(() => {
        el2.style.visibility = "";
        delete el2.dataset.monsterBroken;
        hole.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" }).onfinish = () => hole.remove();
        if (hole.isConnected) {
          mended?.();
        }
      }, host.mend);
    }
    let next = performance.now() + between(900, 2200);
    let size = "";
    const run = setInterval(() => {
      if (!hole.isConnected) {
        clearInterval(run);
        return;
      }
      if (fallen) {
        const rect = el2.getBoundingClientRect();
        const now = `${rect.width}x${rect.height}`;
        place3(rect);
        if (now !== size) {
          if (size) {
            rain.fit();
          }
          size = now;
        }
      }
      const box22 = hole.getBoundingClientRect();
      if (document.hidden || box22.bottom < 0 || box22.top > innerHeight) {
        return;
      }
      rain.draw();
      if (performance.now() > next) {
        next = performance.now() + between(1500, 4200);
        spark(hole);
      }
    }, 70);
  };
  var seeded = (seed) => () => {
    seed = seed * 16807 % 2147483647;
    return (seed - 1) / 2147483646;
  };
  var patches = (layer2, list) => {
    for (const fix of list.filter((one) => one.path === location.pathname)) {
      const el2 = document.querySelectorAll(host.breaks)[fix.n];
      if (!el2) {
        continue;
      }
      const rnd = seeded(fix.seed || 1);
      const mark2 = document.createElement("div");
      mark2.className = "monster-patch";
      mark2.dataset.monsterPatch = "";
      let inner = "";
      const corners = [[0, 0, 45], [100, 0, -45], [0, 100, -45], [100, 100, 45]].filter(() => rnd() < 0.7);
      for (const [cx, cy, turn2] of corners) {
        inner += `<i class="monster-tape" style="left:${cx}%;top:${cy}%;width:${(46 + rnd() * 18).toFixed(0)}px;--turn:${(turn2 + (rnd() - 0.5) * 14).toFixed(0)}deg"></i>`;
      }
      const edges = 1 + Math.floor(rnd() * 2);
      for (let n = 0; n < edges; n += 1) {
        const side = Math.floor(rnd() * 4);
        const along = (15 + rnd() * 70).toFixed(1);
        const [left, top, turn2] = [[along, 0, 90], [along, 100, 90], [0, along, 0], [100, along, 0]][side];
        inner += `<i class="monster-tape" style="left:${left}%;top:${top}%;width:${(30 + rnd() * 14).toFixed(0)}px;--turn:${(turn2 + (rnd() - 0.5) * 20).toFixed(0)}deg"></i>`;
      }
      for (const [x2, y2] of [[1.5, 2], [98.5, 2], [1.5, 98], [98.5, 98], [50, 1.5], [50, 98.5]]) {
        if (rnd() < 0.7) {
          inner += `<b class="monster-nail" style="left:${(x2 + (rnd() - 0.5) * (x2 === 50 ? 30 : 1)).toFixed(1)}%;top:${y2}%;--turn:${Math.round(rnd() * 180)}deg"></b>`;
        }
      }
      mark2.innerHTML = inner;
      layer2.append(mark2);
      const place3 = () => {
        if (!mark2.isConnected) {
          clearInterval(run);
          return;
        }
        const box2 = el2.getBoundingClientRect();
        Object.assign(mark2.style, { left: `${box2.left + scrollX}px`, top: `${box2.top + scrollY}px`, width: `${box2.width}px`, height: `${box2.height}px` });
      };
      const run = setInterval(place3, 300);
      place3();
    }
  };

  // src/swing.js
  var ROPE = 74;
  var APART = 14;
  var box = null;
  var draw = (layer2, x2, y2, angle2, snapped = 0, long = ROPE, knots = 2) => {
    if (!box) {
      box = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      box.setAttribute("class", "monster-swing");
      box.dataset.swing = "";
      box.innerHTML = '<path class="s-rope s-rope-a"/><path class="s-rope s-rope-b"/><path class="s-seat"/><path class="s-knots"/>';
      layer2.append(box);
    }
    box.style.transform = `translate(${x2.toFixed(1)}px, ${y2.toFixed(1)}px)`;
    box.lastElementChild.setAttribute("d", ["", "M-17 0h6", "M-17 0h6M11 0h6"][knots]);
    box.classList.toggle("s-bare", knots < 2 || long < 2);
    const cx = long * Math.sin(angle2);
    const cy = long * Math.cos(angle2);
    const ex = APART * Math.cos(angle2);
    const ey = -APART * Math.sin(angle2);
    const [a, b, seat2] = box.children;
    if (snapped) {
      const held2 = -snapped;
      const hx = held2 * APART;
      a.setAttribute("d", held2 < 0 ? `M${hx} 0V${ROPE}` : `M${-APART} 0q-3 9 2 18`);
      b.setAttribute("d", held2 > 0 ? `M${hx} 0V${ROPE}` : `M${APART} 0q3 9 -2 18`);
      seat2.setAttribute("d", `M${hx} ${ROPE}l${-held2 * 4} ${ROPE * 0.5}`);
      return;
    }
    a.setAttribute("d", `M${-APART} 0L${(cx - ex).toFixed(1)} ${(cy - ey).toFixed(1)}`);
    b.setAttribute("d", `M${APART} 0L${(cx + ex).toFixed(1)} ${(cy + ey).toFixed(1)}`);
    seat2.setAttribute("d", `M${(cx - ex * 1.35).toFixed(1)} ${(cy - ey * 1.35).toFixed(1)}L${(cx + ex * 1.35).toFixed(1)} ${(cy + ey * 1.35).toFixed(1)}`);
  };
  var seat = (x2, y2, angle2) => ({ x: x2 + ROPE * Math.sin(angle2), y: y2 + ROPE * Math.cos(angle2) });
  var end2 = (x2, y2, snapped) => ({ x: x2 - snapped * APART, y: y2 + ROPE });
  var LENGTH = ROPE;
  var away2 = (down = false) => {
    const one = box;
    box = null;
    if (!one) {
      return;
    }
    const go = one.animate(
      [{ opacity: 1 }, { opacity: 0, transform: `${one.style.transform} translateY(${down ? 160 : -30}px)${down ? " rotate(25deg)" : " scaleY(.2)"}` }],
      { duration: down ? 900 : 600, easing: down ? "cubic-bezier(.5,0,.9,.6)" : "ease-in" }
    );
    go.onfinish = () => one.remove();
  };
  var GIVE = 0.6;
  var sag = (t, depth) => t >= GIVE ? 0 : depth * Math.exp(-t * 7) * Math.sin(Math.min(t * 15, Math.PI / 2) + Math.max(0, t * 15 - Math.PI / 2) * 1.4) * (t * 15 < Math.PI / 2 ? 1 : 1);
  var give = (el2, tall = 100, hard = 1) => {
    const depth = (tall > 400 ? 2.5 : tall > 160 ? 4 : 6) * hard;
    if (el2) {
      const frames = [];
      for (let n = 0; n <= 12; n += 1) {
        frames.push({ transform: `translateY(${sag(GIVE * n / 12, depth).toFixed(2)}px)`, offset: n / 12 });
      }
      el2.animate(frames, { duration: GIVE * 1e3, composite: "add" });
    }
    return { start: performance.now(), depth };
  };
  var dust = (layer2, x2, y2) => {
    const cloud = document.createElement("div");
    cloud.className = "monster-thud";
    cloud.style.left = `${x2}px`;
    cloud.style.top = `${y2}px`;
    for (let n = 0; n < 9; n += 1) {
      const bit = document.createElement("i");
      const dx = (n - 4) * 9 + (Math.random() - 0.5) * 8;
      bit.animate(
        [{ transform: "translate(-50%, 0) scale(.4)", opacity: 0.95 }, { transform: `translate(calc(-50% + ${dx * 1.6}px), ${-34 - Math.random() * 30}px) scale(${1.6 + Math.random()})`, opacity: 0 }],
        { duration: 1300 + Math.random() * 500, delay: 80 * Math.abs(n - 4), easing: "cubic-bezier(.2,.8,.4,1)", fill: "both" }
      );
      cloud.append(bit);
    }
    layer2.append(cloud);
    setTimeout(() => cloud.remove(), 2600);
  };

  // src/cookie.js
  var BITES = [[19, 5], [22, 14], [12, 21], [4, 13], [11, 10]];
  var taken = false;
  var eaten = 0;
  var prop = null;
  var mask = null;
  var arm = null;
  var armHome = null;
  var ink = "currentColor";
  var dough = "transparent";
  var NS = "http://www.w3.org/2000/svg";
  var button2 = () => host.cookie ? document.querySelector(host.cookie) : null;
  var place2 = () => {
    const one = button2();
    if (!one || taken || getComputedStyle(one).display === "none") {
      return null;
    }
    const box2 = one.getBoundingClientRect();
    return box2.width ? { x: box2.left + box2.width / 2 + scrollX, y: box2.top + 3 + scrollY } : null;
  };
  var grab = (monster, lift2) => {
    const icon = button2()?.querySelector("svg");
    const body = monster.querySelector(".m-body");
    if (!icon || !body) {
      return false;
    }
    taken = true;
    const outline = [...icon.querySelectorAll("path")].map((one) => one.getAttribute("d")).join(" ");
    const look = getComputedStyle(button2());
    ink = look.color;
    dough = look.backgroundColor;
    const id = `m-bites-${Math.floor(Math.random() * 1e9)}`;
    prop = document.createElementNS(NS, "g");
    prop.setAttribute("class", "m-cookie");
    prop.innerHTML = `<svg x="21" y="35" width="22" height="22" viewBox="0 0 24 24" overflow="visible"><mask id="${id}" maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36"><rect x="-6" y="-6" width="36" height="36" fill="#fff"/></mask><g mask="url(#${id})"><path d="${outline}" fill="${dough}" stroke="${ink}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g></svg>`;
    mask = prop.querySelector("mask");
    arm = body.querySelector(".m-arm-a");
    armHome = arm?.nextSibling ?? null;
    const front = body.querySelector(".m-arm-b");
    body.insertBefore(prop, front);
    if (arm) {
      body.insertBefore(arm, front);
    }
    setTimeout(() => {
      icon.style.transition = "opacity .08s";
      icon.style.opacity = "0";
    }, lift2);
    return true;
  };
  var bite = (layer2) => {
    if (!prop) {
      return false;
    }
    eaten += 1;
    const [bx, by] = BITES[eaten - 1];
    const gap = document.createElementNS(NS, "circle");
    gap.setAttribute("cx", bx);
    gap.setAttribute("cy", by);
    gap.setAttribute("r", eaten === BITES.length ? 30 : 5.5);
    gap.setAttribute("fill", "#000");
    mask.append(gap);
    const box2 = prop.getBoundingClientRect();
    for (let n = 0; n < 7; n += 1) {
      const crumb = document.createElement("i");
      crumb.className = "monster-crumb";
      crumb.style.background = dough;
      crumb.style.borderColor = ink;
      crumb.style.left = `${box2.left + scrollX + bx * box2.width / 24}px`;
      crumb.style.top = `${box2.top + scrollY + by * box2.height / 24}px`;
      layer2.append(crumb);
      const dx = (Math.random() - 0.5) * 50;
      crumb.animate([
        { transform: "translate(0, 0) rotate(0)", opacity: 1 },
        { transform: `translate(${dx}px, ${-12 - Math.random() * 14}px) rotate(90deg)`, opacity: 1, offset: 0.3 },
        { transform: `translate(${dx * 1.5}px, ${30 + Math.random() * 20}px) rotate(220deg)`, opacity: 0 }
      ], { duration: 800 + Math.random() * 400, easing: "ease-in" }).onfinish = () => crumb.remove();
    }
    if (eaten < BITES.length) {
      return true;
    }
    prop.remove();
    prop = null;
    if (arm?.parentNode) {
      arm.parentNode.insertBefore(arm, armHome);
    }
    return false;
  };
  var held = () => prop !== null;
  var BITE_COUNT = BITES.length;

  // src/content.js
  var reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  var chosen = (node) => {
    const now = getSelection();
    return Boolean(now && !now.isCollapsed && now.rangeCount && now.getRangeAt(0).intersectsNode(node));
  };
  var waiting = /* @__PURE__ */ new Set();
  document.addEventListener("selectionchange", () => waiting.forEach((one) => one()));
  var unlessChosen = (node, run) => {
    const once = () => {
      if (!node.parentNode || !chosen(node)) {
        waiting.delete(once);
        run();
      }
    };
    if (chosen(node)) {
      waiting.add(once);
    } else {
      run();
    }
  };
  var busy = /* @__PURE__ */ new WeakSet();
  var swap = (node, start2, end3, stand) => {
    const text = node.data;
    const head = text.slice(0, start2);
    const tail = document.createTextNode(text.slice(end3));
    node.data = head;
    node.after(stand, tail);
    busy.add(node);
    busy.add(tail);
    return () => unlessChosen(stand, () => {
      stand.remove();
      tail.remove();
      busy.delete(node);
      if (node.data === head) {
        node.data = text;
      }
    });
  };
  var wrap = (range) => {
    const { startContainer: node, startOffset: start2, endOffset: end3 } = range;
    if (busy.has(node)) {
      return null;
    }
    const span = document.createElement("span");
    span.className = "monster-moved";
    span.style.display = "inline-block";
    span.textContent = node.data.slice(start2, end3);
    return { span, undo: swap(node, start2, end3, span) };
  };
  var letterNear = (x2, y2) => {
    for (const heading of document.querySelectorAll(`${host.main} h1, ${host.main} h2, ${host.main} h3`)) {
      const box2 = heading.getBoundingClientRect();
      if (!box2.width || box2.top < 70 || box2.bottom > innerHeight - 20) {
        continue;
      }
      const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
      let node = walker.nextNode();
      while (node && !node.textContent.trim()) {
        node = walker.nextNode();
      }
      const at = node ? node.textContent.search(/\S/) : -1;
      if (at < 0 || !/\p{L}/u.test(node.textContent[at])) {
        continue;
      }
      const range = document.createRange();
      range.setStart(node, at);
      range.setEnd(node, at + 1);
      const r = range.getBoundingClientRect();
      const left = r.left + scrollX;
      const top = r.top + scrollY;
      if (Math.abs(left - x2) < 520 && top > y2 - 400 && top < y2 + 60) {
        return { range, left, top, width: r.width, height: r.height };
      }
    }
    return null;
  };
  var swingLetter = (letter) => {
    const made = wrap(letter.range);
    if (!made) {
      return null;
    }
    const { span, undo } = made;
    span.style.transformOrigin = "90% 95%";
    const hang = span.animate(
      [{ transform: "rotate(0)" }, { transform: "rotate(-24deg)", offset: 0.3 }, { transform: "rotate(-17deg)", offset: 0.6 }, { transform: "rotate(-22deg)" }],
      { duration: 1600, easing: "ease-out", fill: "forwards" }
    );
    return {
      letGo: () => {
        hang.cancel();
        span.animate(
          [{ transform: "rotate(-22deg)" }, { transform: "rotate(10deg)" }, { transform: "rotate(-5deg)" }, { transform: "rotate(2deg)" }, { transform: "rotate(0)" }],
          { duration: 900, easing: "ease-out" }
        ).onfinish = undo;
      }
    };
  };
  var caretAt = (cx, cy) => {
    if (document.caretRangeFromPoint) {
      return document.caretRangeFromPoint(cx, cy);
    }
    const at = document.caretPositionFromPoint?.(cx, cy);
    if (!at?.offsetNode) {
      return null;
    }
    const range = document.createRange();
    range.setStart(at.offsetNode, at.offset);
    range.collapse(true);
    return range;
  };
  var movable = (node, also = "h1, h2") => node?.nodeType === Node.TEXT_NODE && !busy.has(node) && node.parentElement?.closest(host.main) && !node.parentElement.closest(`a, button, label, input, select, textarea, [contenteditable], .monster-moved, .monster-wave${also ? `, ${also}` : ""}`);
  var textAt = (x2, y2, face2) => {
    for (const ahead of [22, 34, 48, 64]) {
      for (const down of [6, 11, 16]) {
        const at = caretAt(x2 + face2 * ahead - scrollX, y2 + down - scrollY);
        const node = at?.startContainer;
        if (movable(node) && /\S/.test(node.textContent[at.startOffset] ?? "")) {
          return at;
        }
      }
    }
    return null;
  };
  var letters = (node, start2, end3) => {
    const text = node.textContent.slice(start2, end3);
    const outer = document.createElement("span");
    outer.className = "monster-wave";
    const chars = [];
    for (const part of text.split(/(\s+)/)) {
      if (!part) {
        continue;
      }
      if (/^\s+$/.test(part)) {
        outer.append(part);
        continue;
      }
      const word = document.createElement("span");
      word.style.whiteSpace = "nowrap";
      for (const char of part) {
        const one = document.createElement("span");
        one.style.display = "inline-block";
        one.textContent = char;
        word.append(one);
        chars.push(one);
      }
      outer.append(word);
    }
    const undo = swap(node, start2, end3, outer);
    return { chars, undo };
  };
  var whenDone = (runs, then2) => {
    let left = runs.length;
    if (!left) {
      then2();
    }
    runs.forEach((run) => {
      run.onfinish = () => {
        left -= 1;
        if (!left) {
          then2();
        }
      };
      run.oncancel = run.onfinish;
    });
  };
  var kickable = (x2, y2, face2) => {
    lift();
    const at = textAt(x2, y2, face2);
    const node = at?.startContainer;
    if (!node) {
      return null;
    }
    const text = node.textContent;
    let start2 = at.startOffset;
    let end3 = at.startOffset;
    while (start2 > 0 && /\S/.test(text[start2 - 1])) {
      start2 -= 1;
    }
    while (end3 < text.length && /\S/.test(text[end3])) {
      end3 += 1;
    }
    return end3 - start2 >= 2 ? { node, start: start2, end: end3 } : null;
  };
  var kick = (word, face2) => {
    const { node } = word;
    if (!node.parentNode || reduced()) {
      return false;
    }
    const length = node.textContent.length;
    const from = face2 > 0 ? word.start : Math.max(0, word.end - 70);
    const to = face2 > 0 ? Math.min(length, word.start + 70) : word.end;
    const made = letters(node, from, to);
    const hit2 = face2 > 0 ? word.end - word.start : made.chars.length - (word.end - word.start);
    const runs = made.chars.map((one, n) => {
      const k = face2 > 0 ? n : made.chars.length - 1 - n;
      const struck = face2 > 0 ? n < hit2 : n >= hit2;
      if (struck) {
        return one.animate([
          { transform: "translate(0, 0)" },
          { transform: `translate(${face2 * 9}px, -3px) rotate(${face2 * 8}deg)`, offset: 0.2 },
          { transform: `translate(${face2 * 4}px, 1px) rotate(${-face2 * 3}deg)`, offset: 0.55 },
          { transform: "translate(0, 0)" }
        ], { duration: 700, easing: "cubic-bezier(.2,.8,.3,1)" });
      }
      const lift2 = 2 + 8 * Math.exp(-k / 22);
      return one.animate([
        { transform: "translateY(0)" },
        { transform: `translateY(${-lift2}px) rotate(${-face2 * lift2 * 0.9}deg)`, offset: 0.35 },
        { transform: `translateY(${lift2 * 0.35}px) rotate(${face2 * lift2 * 0.3}deg)`, offset: 0.7 },
        { transform: "translateY(0)" }
      ], { duration: 460, delay: 90 + k * 24, easing: "ease-in-out" });
    });
    whenDone(runs, made.undo);
    return true;
  };
  var TEXT_GIVE = 0.9;
  var textSag = (t, depth) => t >= TEXT_GIVE ? 0 : depth * Math.exp(-4.5 * t) * Math.sin(11 * t) * (1 - (t / TEXT_GIVE) ** 4);
  var dent = (x2, y2, depth) => {
    lift();
    if (reduced()) {
      return false;
    }
    let at = null;
    for (const down of [4, 9, 14]) {
      at = caretAt(x2 - scrollX, y2 + down - scrollY);
      if (movable(at?.startContainer, "")) {
        break;
      }
      at = null;
    }
    const node = at?.startContainer;
    if (!node) {
      return false;
    }
    const from = Math.max(0, at.startOffset - 16);
    const to = Math.min(node.textContent.length, at.startOffset + 16);
    if (!/\S/.test(node.textContent.slice(from, to))) {
      return false;
    }
    const made = letters(node, from, to);
    const SPREAD = 30;
    const runs = made.chars.map((one) => {
      const box2 = one.getBoundingClientRect();
      const dx = box2.left + box2.width / 2 + scrollX - x2;
      if (Math.abs(box2.top + scrollY - y2) > box2.height * 0.8) {
        return null;
      }
      const share = Math.exp(-((dx / SPREAD) ** 2));
      if (share < 0.04) {
        return null;
      }
      const frames = [];
      for (let n = 0; n <= 16; n += 1) {
        const down = textSag(TEXT_GIVE * n / 16, depth) * share;
        const slope = down * (-2 * dx / SPREAD ** 2);
        frames.push({ transform: `translateY(${down.toFixed(2)}px) rotate(${(Math.atan(slope) * 57.3).toFixed(2)}deg)`, offset: n / 16 });
      }
      return one.animate(frames, { duration: TEXT_GIVE * 1e3, delay: Math.abs(dx) * 0.8, easing: "linear" });
    }).filter(Boolean);
    whenDone(runs, made.undo);
    return runs.length > 0;
  };
  var TREAD = 2.6;
  var TREAD_SPREAD = 20;
  var foot = null;
  var settling = null;
  var pen2 = null;
  var FEET = 9;
  var lift = (gently = false) => {
    if (!gently) {
      settling?.();
      settling = null;
    }
    if (!foot) {
      return;
    }
    const { made, chars } = foot;
    foot = null;
    if (!gently) {
      made.undo();
      return;
    }
    const runs = chars.map((one) => one.el.style.transform && one.el.animate(
      [{ transform: one.el.style.transform }, { transform: "none" }],
      { duration: 260, easing: "ease-out" }
    )).filter(Boolean);
    chars.forEach((one) => {
      one.el.style.transform = "";
    });
    settling = made.undo;
    whenDone(runs, made.undo);
  };
  var tread = (x2, ledge2, dt, press2 = 1) => {
    if (reduced() || chosen(ledge2.el)) {
      lift(true);
      return 0;
    }
    const fresh = !foot || foot.el !== ledge2.el || Math.abs(foot.y - ledge2.y) > 2 || x2 < foot.left || x2 > foot.right || !foot.made.chars[0]?.isConnected;
    if (fresh) {
      const same = foot?.el === ledge2.el;
      const depth = same ? foot.depth : 0;
      const step = same ? foot.step : 0;
      lift();
      let at = null;
      for (const down of [3, 7, 12]) {
        at = caretAt(x2 - scrollX, ledge2.y + down - scrollY);
        if (movable(at?.startContainer, "") && ledge2.el.contains(at.startContainer)) {
          break;
        }
        at = null;
      }
      const node = at?.startContainer;
      if (!node) {
        return 0;
      }
      const from = Math.max(0, at.startOffset - 14);
      const to = Math.min(node.textContent.length, at.startOffset + 14);
      if (!/\S/.test(node.textContent.slice(from, to))) {
        return 0;
      }
      const made = letters(node, from, to);
      const style = getComputedStyle(node.parentElement);
      pen2 ??= document.createElement("canvas").getContext("2d");
      pen2.font = style.font || `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      const upper = style.textTransform === "uppercase";
      const chars = made.chars.map((one) => {
        const box2 = one.getBoundingClientRect();
        const m = pen2.measureText(upper ? one.textContent.toUpperCase() : one.textContent);
        const baseline = box2.top + (box2.height - m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 + m.fontBoundingBoxAscent;
        return { el: one, mid: box2.left + box2.width / 2 + scrollX, half: box2.width / 2, top: box2.top + scrollY, tall: box2.height, ink: baseline - m.actualBoundingBoxAscent + scrollY };
      }).filter((one) => Math.abs(one.top - ledge2.y) < one.tall);
      const line = chars.filter((one) => Math.abs(one.top - chars[0]?.top) < 2);
      if (line.length < 4) {
        made.undo();
        return 0;
      }
      const ends = [line[0].mid, line[line.length - 1].mid];
      foot = { el: ledge2.el, y: ledge2.y, made, chars, depth, step, left: from > 0 ? ends[0] + TREAD_SPREAD : -Infinity, right: to < node.textContent.length ? ends[1] - TREAD_SPREAD : Infinity };
    }
    const want = TREAD * press2;
    const speed2 = press2 === 1 ? 8 : want > foot.depth ? 45 : 14;
    foot.depth += (want - foot.depth) * Math.min(1, dt * speed2);
    const under = foot.chars.filter((one) => Math.abs(one.mid - x2) < one.half + FEET);
    const ground = under.length ? Math.min(...under.map((one) => one.ink)) - ledge2.y : 0;
    foot.step += (ground - foot.step) * Math.min(1, dt * 14);
    for (const one of foot.chars) {
      const dx = one.mid - x2;
      const share = Math.exp(-((dx / TREAD_SPREAD) ** 2));
      const down = foot.depth * share;
      const slope = down * (-2 * dx / TREAD_SPREAD ** 2);
      one.el.style.transform = share < 0.02 ? "" : `translateY(${down.toFixed(2)}px) rotate(${(Math.atan(slope) * 57.3).toFixed(2)}deg)`;
    }
    return foot.step + foot.depth;
  };
  var flipper = (el2, face2) => {
    el2.style.transformOrigin = face2 > 0 ? "100% 50%" : "0% 50%";
    el2.animate([
      { transform: "rotate(0)" },
      { transform: `rotate(${face2 * 9}deg)`, offset: 0.25 },
      { transform: `rotate(${-face2 * 6}deg)`, offset: 0.5 },
      { transform: `rotate(${face2 * 2}deg)`, offset: 0.75 },
      { transform: "rotate(0)" }
    ], { duration: 650, easing: "ease-out" }).onfinish = () => {
      el2.style.transformOrigin = "";
    };
  };
  var listOf = (el2) => {
    const list = el2?.closest(`${host.main} ul, ${host.main} ol`);
    const items = list ? [...list.children].filter((one) => one.matches("li")) : [];
    return items.length >= 3 ? items : null;
  };
  var chain = (items, face2) => {
    items.slice(0, 8).forEach((item, n) => {
      const d = face2 * Math.max(6, 34 - n * 5);
      item.animate([
        { transform: "translateX(0)" },
        { transform: `translateX(${d}px) rotate(${face2 * 0.6}deg)`, offset: 0.4 },
        { transform: `translateX(${-d * 0.2}px)`, offset: 0.75 },
        { transform: "translateX(0)" }
      ], { duration: 1500, delay: n * 90, easing: "ease-in-out" });
    });
  };
  var rowAt = (x2, y2, on) => {
    const hit2 = document.elementsFromPoint(x2 - scrollX, y2 + 6 - scrollY).map((one) => one.closest(`${host.main} tr`)).find(Boolean);
    if (hit2) {
      return hit2;
    }
    const first = on?.closest?.(`${host.main} tr`) ?? on?.querySelector?.("table tr");
    const top = first?.getBoundingClientRect().top;
    return first && top !== void 0 && top + scrollY - y2 < 90 && top + scrollY - y2 > -10 ? first : null;
  };
  var rowNear = (x2, y2) => {
    for (const row of document.querySelectorAll(`${host.main} tr`)) {
      const box2 = row.getBoundingClientRect();
      if (box2.width < 120 || box2.top < 80 || box2.bottom > innerHeight - 20) {
        continue;
      }
      const top = box2.top + scrollY;
      const spot = Math.min(Math.max(x2, box2.left + scrollX + 30), box2.right + scrollX - 30);
      if (Math.abs(spot - x2) < 520 && top > y2 - 380 && top < y2 + 300) {
        return { row, spot, y: top };
      }
    }
    return null;
  };
  var drum = (row) => {
    [...row.children].forEach((cell, n) => {
      cell.animate(
        [{ transform: "translateY(0)" }, { transform: "translateY(-5px)", offset: 0.3 }, { transform: "translateY(1px)", offset: 0.6 }, { transform: "translateY(0)" }],
        { duration: 320, delay: n * 70, iterations: 3, easing: "ease-out" }
      );
    });
  };
  var tapped = /* @__PURE__ */ new WeakMap();
  var key = (x2, y2) => {
    const link = document.elementsFromPoint(x2 - scrollX, y2 + 6 - scrollY).map((one) => one.closest(`header nav a, header nav button${host.lamp ? `, ${host.lamp}` : ""}`)).find(Boolean);
    if (!link || performance.now() - (tapped.get(link) ?? 0) < 900) {
      return;
    }
    tapped.set(link, performance.now());
    link.animate([{ transform: "translateY(0)" }, { transform: "translateY(3px)", offset: 0.35 }, { transform: "translateY(-1px)", offset: 0.7 }, { transform: "translateY(0)" }], { duration: 260, easing: "ease-out" });
  };
  var switchSpot = () => {
    const one = host.lamp ? document.querySelector(host.lamp) : null;
    const box2 = one?.getBoundingClientRect();
    if (!box2?.width || box2.top < 0 || box2.bottom > innerHeight) {
      return null;
    }
    return { x: box2.left + box2.width / 2 + scrollX, y: box2.top + 8 + scrollY, el: one };
  };
  var dim = (layer2, monster, x2, y2) => {
    const shade = document.createElement("div");
    shade.className = "monster-shade";
    const shadow = document.createElement("div");
    shadow.className = "monster-shadow";
    shadow.innerHTML = monster.querySelector("svg").outerHTML;
    Object.assign(shadow.style, { left: `${x2}px`, top: `${y2}px` });
    layer2.append(shade, shadow);
    shade.animate([{ opacity: 0 }, { opacity: 1 }], { duration: reduced() ? 0 : 180, fill: "forwards" });
    shadow.animate([{ opacity: 0, transform: "translate(-50%, -100%) scale(1.6)" }, { opacity: 0.55, transform: "translate(-50%, -100%) scale(4.2)" }], { duration: 900, easing: "ease-out", fill: "forwards" });
    return () => {
      shade.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: "forwards" }).onfinish = () => shade.remove();
      shadow.remove();
    };
  };

  // src/monster.js
  var GRAVITY = 1900;
  var THROW = 750;
  var TOO_HIGH = 260;
  var MEMORY = host.memory;
  var GAITS = { stroll: 36, waddle: 24, skip: 50, tiptoe: 17, march: 44, moon: 28 };
  var PASTIMES = ["game", "read", "nap"];
  var GAMES = ["trampoline", "treadmill", "slip"];
  var WARY = 2;
  var CALM = ["watch", "teeter", "walk", "look", "wave", "dance", "bow", "sneeze", "flex", "scratch", "dress", "kiss", "bored", "game", "read", "yawn", "drowsy", "nap", "wake", "hands", "sigh"];
  var drops = 0;
  var waryUntil = 0;
  var kissAt = 0;
  var handsAt = 0;
  var breakAt = 0;
  var repair = null;
  var patched = [];
  var wear = null;
  var wearAt = 0;
  var gestureAt = 0;
  var gesture = null;
  var area = null;
  var roam = null;
  var roamedAt = 0;
  var swing = null;
  var rescued = false;
  var trick = null;
  var missed = false;
  var springy = null;
  var textUntil = 0;
  var leaving = null;
  var pace = 1;
  var hurry = 1;
  var rated = 1;
  var teeterAt = 0;
  var blinkAt = 0;
  var gaze = null;
  var gazeAt = 0;
  var film = null;
  var scrolled = { at: 0, y: 0, v: 0 };
  var slipAt = 0;
  var mouseAt = 0;
  var grip = null;
  var pointerAt = 0;
  var fake = null;
  var swallow = 0;
  var sneak = false;
  var livelyAt = 0;
  var swingAt = 0;
  var swingTry = 0;
  var debut = false;
  var debutAt = 0;
  var showoff = false;
  var COSTUMES = ["santa", "shades", "party", "crown", "bowtie", "scarf"];
  var GESTURES = { wave: 1700, dance: 3400, bow: 1900, sneeze: 2300, flex: 2400, scratch: 2600 };
  var between2 = (low, high) => low + Math.random() * (high - low);
  var clamp2 = (value, low, high) => Math.min(high, Math.max(low, value));
  var width = () => document.documentElement.clientWidth;
  var remember = (value) => {
    try {
      sessionStorage.setItem(MEMORY, JSON.stringify({ ...value, drops, waryUntil, kissAt, breakAt, repair, patched, wear, wearAt, debut }));
    } catch (e) {
    }
  };
  var memory = () => {
    try {
      return JSON.parse(sessionStorage.getItem(MEMORY) ?? "{}") ?? {};
    } catch (e) {
      return {};
    }
  };
  var LOOKS = { bounce: "jump", press: "land", tread: "walk", tumble: "fall" };
  var layer;
  var gone = false;
  var el;
  var state = "away";
  var x = 0;
  var y = 0;
  var vx = 0;
  var vy = 0;
  var face = 1;
  var tilt = 0;
  var ledge = null;
  var goal = null;
  var highest = 0;
  var angry = false;
  var calmAt = 0;
  var until = 0;
  var then = null;
  var decide = 0;
  var looked = 0;
  var hand = null;
  var last2 = 0;
  var throws = 0;
  var dropped = false;
  var mouse = null;
  var been = [];
  var course = 1;
  var hops = 0;
  var sunk = 0;
  var keyAt = 0;
  var tricks = [];
  var letterAt = 0;
  var turns = 0;
  var fiddleAt = 0;
  var FIDDLES = ["shove", "flipper", "chain", "hide", "drum", "letter", "lights"];
  var climb = null;
  var playful = 0;
  var wish = null;
  var pastime = null;
  var game = null;
  var own = (names2) => {
    if (names2.includes(wish)) {
      wish = null;
    }
  };
  var set = (next, ms = 0, after = null) => {
    if (game && !(next in LOOKS)) {
      rest(game.name === "treadmill" ? face * game.pace : vx, place()?.r);
      game = null;
      delete el.dataset.on;
      playful = performance.now() + between2(35e3, 8e4);
    }
    if (climb && !["throw", "cast", "climb"].includes(next)) {
      climb = null;
      away();
    }
    if (!["walk", "look", "crouch", "jump", "land"].includes(next)) {
      livelyAt = performance.now();
    }
    rate(1);
    state = next;
    el.dataset.state = LOOKS[next] ?? next;
    until = ms ? performance.now() + ms : 0;
    then = after;
  };
  var rate = (to) => {
    if (to === rated || Math.abs(to - rated) < 0.03 && to !== 1) {
      return;
    }
    rated = to;
    for (const one of el.getAnimations({ subtree: true })) {
      one.playbackRate = to;
    }
  };
  var paint2 = () => {
    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${tilt.toFixed(1)}deg)`;
    el.style.setProperty("--face", face);
  };
  var other = (list, not) => {
    const rest2 = list.filter((one) => one !== not);
    return rest2[Math.floor(Math.random() * rest2.length)];
  };
  var chill = () => {
    pastime = PASTIMES.includes(wish) ? wish : other(PASTIMES, pastime);
    own(PASTIMES);
    const up = () => set("look", 1600, walk);
    if (pastime === "nap") {
      set("yawn", 2e3, () => set("drowsy", 4600, () => set("nap", between2(9e3, 17e3), () => set("wake", 2e3, up))));
    } else {
      const thing = pastime;
      set("bored", 3e3, () => set(`fetch-${thing}`, 1300, () => set(thing, between2(9e3, 17e3), () => set(`stow-${thing}`, 900, up))));
    }
  };
  var handstand = () => {
    own(["hands"]);
    handsAt = Date.now() + between2(6e4, 12e4);
    set("flip", 620, () => set("hands", between2(6e3, 1e4), () => set("unflip", 520, walk)));
  };
  var kiss = () => {
    own(["kiss"]);
    kissAt = Date.now() + between2(18e4, 36e4);
    remember({ throws });
    set("kiss", 3600, walk);
  };
  var walk = () => {
    if (held() && el.dataset.carry === "cookie" && ledge?.el) {
      el.dataset.carry = "eating";
      return feast();
    }
    tilt = 0;
    if (PASTIMES.includes(wish)) {
      return chill();
    }
    if (wish === "kiss") {
      return kiss();
    }
    if (wish === "hands") {
      return handstand();
    }
    if (wish in GESTURES || wish === "dress" || COSTUMES.includes(wish)) {
      return gest();
    }
    if (FIDDLES.includes(wish) && fiddle(wish)) {
      return void 0;
    }
    if ((wish === "bounce" || wish === "fail") && bounce() || (wish === "swing" || wish === "rip") && swingFrom() || wish === "cookie" && snack()) {
      return void 0;
    }
    let gait = other(Object.keys(GAITS), el.dataset.gait);
    if (gait === "moon" && Math.random() < 0.75) {
      gait = other(Object.keys(GAITS).filter((one) => one !== "moon"), el.dataset.gait);
    }
    el.dataset.gait = angry ? "stroll" : roam ? "march" : gait;
    if (angry && !el.dataset.mood) {
      el.dataset.mood = "cross";
    }
    decide = performance.now() + (angry ? between2(1700, 3400) : between2(1600, 4e3));
    el.style.setProperty("--cycle", `${(20 / (angry ? 66 : GAITS[el.dataset.gait])).toFixed(2)}s`);
    const going = state === "walk";
    set("walk");
    if (!going) {
      pace = 0.12;
    }
    hurry = !angry && !roam && ledge?.el && !ledge.text && ledge.right - ledge.left > 640 && Math.random() < 0.35 ? 1.3 : 1;
  };
  var inView = (at) => at > scrollY + 60 && at < scrollY + innerHeight - 10;
  var nextLedge = (fleeing = false) => {
    const options = [];
    const up = roam && course < 0;
    const due = swingDue() && !fleeing;
    const below = due ? ledges(y - 150, y + 460 + LENGTH + 40) : null;
    for (const to of ledges(y - (angry ? 0 : up ? 460 : 150), y + (angry ? 360 : up ? 150 : 460))) {
      if (to.el === ledge?.el) {
        continue;
      }
      const spot = clamp2(x + face * between2(10, 220), to.left + 14, to.right - 14);
      const dx = Math.abs(spot - x);
      if (fleeing && (spot - x) * face < -10) {
        continue;
      }
      const dy = to.y - y;
      if (dx > (angry ? 260 : 320) || dy > 380 || Math.abs(dy) < 14 && dx < 40) {
        continue;
      }
      if (roam) {
        if (dy * course > 20) {
          options.push({ ...to, spot, weight: dy * course + (been.includes(to.el) ? 0 : 80) });
        }
      } else if (angry) {
        if (dy > 20) {
          options.push({ ...to, spot, weight: dy + 60 });
        }
      } else {
        let weight = 1 + dx / 200 + Math.abs(dy) / 200;
        weight *= been.includes(to.el) ? 0.06 : 1;
        weight *= to.text ? 0.3 : 1;
        weight *= wish === "break" && breaks(to.el) ? 40 : 1;
        weight *= performance.now() > fiddleAt && !wish && (to.el?.matches?.(`a, button, [role=button], summary, ${host.breaks}`) || to.el?.closest?.(`${host.main} ul, ${host.main} ol, ${host.main} table`)) ? 4 : 1;
        weight *= dy * course > 0 ? 2.2 : 1;
        weight *= due && swingSpot(to, spot, below) !== void 0 ? 8 : 1;
        if (!inView(to.y) && Date.now() - roamedAt > 9e4) {
          const back = Math.sign(scrollY + innerHeight / 2 - y);
          weight *= inView(y) ? 0.12 : dy * back > 0 ? 6 : 0.1;
        }
        options.push({ ...to, spot, weight });
      }
    }
    let pick = Math.random() * options.reduce((sum, one) => sum + one.weight, 0);
    return options.find((one) => (pick -= one.weight) <= 0) ?? null;
  };
  var leap = (to) => {
    const far = Math.abs(to.spot - x);
    let rise = Math.max(to.flip ? 95 : 26, y - to.y + (to.flip ? 95 : 30), far * 0.24);
    let time = 0;
    for (let n = 0; n < 12; n += 1) {
      vy = -Math.sqrt(2 * GRAVITY * rise);
      time = (-vy + Math.sqrt(Math.max(0, vy * vy + 2 * GRAVITY * (to.y - y)))) / GRAVITY;
      if (far / time <= 480) {
        break;
      }
      rise *= 1.25;
    }
    to.start = performance.now();
    to.time = time;
    vx = (to.spot - x) / time;
    face = vx < -8 ? -1 : vx > 8 ? 1 : face;
    goal = to;
    ledge = null;
    set(to.flip ? "flip-air" : "jump");
  };
  var hop = (fleeing = false) => {
    const to = nextLedge(fleeing);
    if (!to) {
      return false;
    }
    face = to.spot < x - 8 ? -1 : to.spot > x + 8 ? 1 : face;
    hops += 1;
    if (hops % 6 === 0) {
      course = Math.random() < 0.6 ? -course : course;
    }
    set("crouch", fleeing ? 70 : 240, () => leap(to));
    return true;
  };
  var fall = () => {
    ledge = null;
    goal = null;
    highest = y;
    set("fall");
  };
  var crash = () => {
    const sulk = () => set("stomp", 3400, () => {
      angry = true;
      calmAt = performance.now() + between2(2e4, 4e4);
      walk();
    });
    const swear = () => {
      el.style.setProperty("--shift", `${(clamp2(x, scrollX + 58, scrollX + width() - 58) - x).toFixed(0)}px`);
      set("curse", 2500, sulk);
    };
    set("crash", 260, () => set("down", 1300, swear));
  };
  var swingNow = () => {
    if (!swingDue() || !swingFrom()) {
      return false;
    }
    swingAt = performance.now() + between2(45e3, 9e4);
    return true;
  };
  var sink = (depth) => dent(x, y, depth) ? { start: performance.now(), depth, text: true } : null;
  var land = (on, hard) => {
    const deep = hard && on.y - highest > TOO_HIGH;
    ledge = on;
    turns = 0;
    been = [on.el, ...been.filter((one) => one !== on.el)].slice(0, 7);
    if (dropped && hard) {
      drops += 1;
      if (drops === WARY) {
        waryUntil = Date.now() + between2(5e4, 7e4);
      }
      remember({ throws });
    }
    dropped = false;
    goal = null;
    el.style.setProperty("--impact", (hard ? clamp2((on.y - highest) / TOO_HIGH, 0.3, 1) : 0.7).toFixed(2));
    y = on.y;
    vx = vy = tilt = 0;
    textUntil = on.heading ? performance.now() + between2(1200, 2200) : on.text ? performance.now() + between2(2500, 5e3) : Infinity;
    springy = on.el && !on.text ? give(on.el, on.tall, hard ? 1.4 : 1) : on.text ? sink(hard ? 7 : 5) : null;
    if (trick && !hard) {
      return bounced(on);
    }
    trick = null;
    if (rescued) {
      rescued = false;
      if (!deep) {
        return set("relief", 1600, () => set("thanks", 2200, walk));
      }
    }
    if (deep) {
      return crash();
    }
    const settle = springy?.text ? TEXT_GIVE * 1e3 + 120 : 430;
    set("land", settle, () => hard ? set("brush", 1900, walk) : entrance() || swingNow() || !wish && Math.random() < 0.7 && fiddle() || walk());
  };
  var stayOut = ({ plane, back, from }) => {
    if (plane) {
      setTimeout(() => {
        remember({ throws, back });
        fly(layer, from);
      }, Math.max(1200, plane - Date.now()));
    }
    setTimeout(() => {
      remember({ throws });
      angry = true;
      calmAt = performance.now() + between2(2e4, 4e4);
      knock();
    }, Math.min(2 ** 31 - 1, Math.max(0, back - Date.now())));
  };
  var leave = () => {
    dropped = false;
    throws += 1;
    const out = { throws, from: x < scrollX + width() / 2 ? -1 : 1, plane: Date.now() + between2(2500, 5e3), back: Date.now() + between2(6e4, 12e4) * 2 ** (throws - 1) };
    remember(out);
    set("away");
    el.hidden = true;
    stayOut(out);
  };
  var handAt = () => ({ x: x + face * 13, y: y - 44 });
  var ropeUp = () => {
    const high = ledges(Math.max(y - 560, scrollY + 80), y - 130).filter((one) => !one.text && one.el && one.right - one.left > 60 && x > one.left - 30 && x < one.right + 30);
    const to = high[Math.floor(Math.random() * high.length)];
    if (!to) {
      return false;
    }
    own(["rope"]);
    const inset = 16 + (to.radius ?? 0);
    const spot = clamp2(x + face * 13, to.left + inset, to.right - inset);
    set("throw", 1e3, () => {
      set("cast");
      climb = { to: { ...to, spot }, hand: handAt(), part: 0 };
    });
    return true;
  };
  var climbOn = (dt, now) => {
    const { to, hand: hand2 } = climb;
    const there = again(to);
    if (!there || Math.abs(there.y - to.y) > 4) {
      return fall();
    }
    if (state === "cast") {
      climb.part = Math.min(1, climb.part + dt * 2.2);
      cast(layer, hand2, { x: to.spot, y: to.y - 4 }, climb.part);
      if (climb.part === 1) {
        ledge = null;
        set("climb");
      }
      return;
    }
    y -= 95 * dt * (0.45 + Math.abs(Math.sin(now / 190)));
    const done = clamp2((hand2.y + 44 - y) / Math.max(1, hand2.y + 44 - to.y), 0, 1);
    x += (hand2.x + (to.spot - hand2.x) * done - x) * Math.min(1, dt * 8);
    tilt = Math.sin(now / 300) * 3;
    if (y < to.y + 34) {
      leap(to);
    }
  };
  var play = (eager = false) => {
    const at = place();
    if (!at || !inView(y)) {
      return false;
    }
    face = at.x < x ? -1 : 1;
    if (!eager && (Math.abs(at.x - x) > 900 || at.y < y - 260)) {
      return false;
    }
    set("crouch", 320, () => {
      const now = place();
      if (now) {
        leap({ el: null, toy: true, spot: now.x, y: now.y });
      } else {
        walk();
      }
    });
    return true;
  };
  var board = (at) => {
    const run = at.folded && wish !== "trampoline" && !showoff && (wish ? true : Math.random() < 0.5);
    showoff = false;
    game = { name: run ? "treadmill" : "trampoline", side: 0, height: 0, speed: 0, left: Math.round(between2(3, 6)), pace: 40, end: performance.now() + between2(5e3, 8500) };
    game.slips = run && (wish ? wish === "slip" : Math.random() < 0.4);
    own(GAMES);
    el.dataset.on = game.name;
    el.dataset.gait = "stroll";
    tilt = 0;
    hit(run ? 160 : vy);
    if (run) {
      face = Math.random() < 0.75 ? 1 : -1;
    }
    set(run ? "tread" : "press");
  };
  var vanish = () => {
    set("away");
    el.hidden = true;
    setTimeout(knock, between2(9e3, 2e4));
  };
  var playOn = (dt, now) => {
    if (state === "tumble") {
      vy += GRAVITY * dt;
      x += vx * dt;
      y += vy * dt;
      tilt += vx * dt * 2.2;
      return y > scrollY + innerHeight + 70 ? vanish() : void 0;
    }
    const at = place();
    if (!at || game.name === "treadmill" && !at.folded) {
      vx = 0;
      vy = -260;
      return fall();
    }
    if (state === "press") {
      x = at.x + game.side;
      y = at.y + Math.max(0, pressed());
      if (rising()) {
        game.left -= 1;
        const to = game.left <= 0 && nextLedge();
        if (to) {
          return leap(to);
        }
        game.speed = Math.sqrt(2 * GRAVITY * between2(60, 120));
        set("bounce");
      }
    } else if (state === "bounce") {
      game.speed -= GRAVITY * dt;
      game.height += game.speed * dt;
      el.style.setProperty("--air", clamp2(-game.speed / 600, -1, 1).toFixed(2));
      el.style.setProperty("--stretch", Math.min(0.13, Math.abs(game.speed) / 5e3).toFixed(3));
      game.side += (Math.sin(now / 400) * 12 - game.side) * Math.min(1, dt * 3);
      x = at.x + game.side;
      y = at.y - game.height;
      if (game.height <= 0 && game.speed < 0) {
        hit(-game.speed);
        game.height = 0;
        if (game.left < -3) {
          return fall();
        }
        set("press");
      }
    } else {
      const rest2 = (game.end - now) / 1e3;
      const wanted = game.slips ? 380 : rest2 < 1.2 ? 45 : 170 + 130 * Math.sin(now / 900);
      game.pace += (wanted - game.pace) * Math.min(1, dt * 1.3);
      turn(face * game.pace * dt, at.r);
      game.side = Math.sin(now / 260) * 3 - (game.slips ? face * clamp2(4 - rest2, 0, 4) * 3.5 : 0);
      x = at.x + game.side;
      y = at.y + pressed() + at.r - Math.sqrt(at.r * at.r - game.side * game.side);
      tilt = face * clamp2(game.pace / 32, 0, 11);
      if (now - looked > 160) {
        looked = now;
        el.getAnimations({ subtree: true }).forEach((one) => /^m-(step|bob|swing)$/.test(one.animationName) && one.updatePlaybackRate(clamp2(game.pace / 75, 0.6, 4)));
      }
      if (rest2 <= 0) {
        if (game.slips) {
          vx = -face * 190;
          vy = -330;
          rest(face * game.pace, at.r);
          return set("tumble");
        }
        tilt = 0;
        const to = nextLedge();
        return to ? leap(to) : fall();
      }
    }
  };
  var restless = () => {
    const now = Date.now();
    if (roam) {
      if ((y - roam.from) * course >= roam.far) {
        roam = null;
        roamedAt = now;
        area = null;
      }
      return !!roam;
    }
    if (!area || Math.abs(y - area.y) > innerHeight * 0.9) {
      area = { y, since: now, stay: between2(3e4, 6e4) };
    }
    if (wish === "roam" || inView(y) && now - area.since > area.stay) {
      own(["roam"]);
      course = y + innerHeight * 1.3 < floor() - 60 ? 1 : -1;
      roam = { from: y, far: innerHeight * between2(1.2, 2.2) };
      el.dataset.gait = "march";
    }
    return !!roam;
  };
  var gest = () => {
    if (Date.now() > wearAt || wish === "dress" || COSTUMES.includes(wish)) {
      return dress();
    }
    gesture = Object.keys(GESTURES).includes(wish) ? wish : other(Object.keys(GESTURES), gesture);
    own([...Object.keys(GESTURES), "dress", ...COSTUMES]);
    gestureAt = performance.now() + between2(15e3, 35e3);
    set(gesture, GESTURES[gesture], walk);
  };
  var dress = () => {
    const next = COSTUMES.includes(wish) ? wish : wear && Math.random() < 0.35 ? null : other(COSTUMES, wear);
    own(["dress", ...COSTUMES]);
    wearAt = Date.now() + between2(12e4, 3e5);
    set("dress", 1100, () => set("look", 1300, walk));
    setTimeout(() => {
      wear = next;
      el.dataset.wear = wear ?? "";
      remember({ throws });
    }, 450);
  };
  var bounce = (turned = false) => {
    const chain2 = [];
    let at = { x, y, el: ledge?.el };
    for (let n = 0; n < 3; n += 1) {
      const near = ledges(at.y - 220, at.y + 220).filter((one) => one.el && one.el !== at.el && !chain2.some((done) => done.el === one.el) && inView(one.y) && one.right - one.left > 40).map((one) => ({ ...one, spot: clamp2(at.x + face * between2(110, 230), one.left + 14, one.right - 14) })).filter((one) => (one.spot - at.x) * face > 50 && Math.abs(one.spot - at.x) < 320);
      const next = near[Math.floor(Math.random() * near.length)];
      if (!next) {
        break;
      }
      chain2.push(next);
      at = { x: next.spot, y: next.y, el: next.el };
    }
    if (chain2.length < 2) {
      if (turned) {
        face = -face;
        return false;
      }
      face = -face;
      return bounce(true);
    }
    chain2.fail = wish === "fail";
    own(["bounce", "fail"]);
    trick = chain2;
    set("crouch", 260, () => leap(trick.shift()));
    return true;
  };
  var bounced = (on) => {
    springy = on.text ? sink(8) : give(on.el, on.tall, 1.6);
    if (trick.length === 1 && (Math.random() < 0.25 || trick.fail)) {
      own(["bounce", "fail"]);
      trick = null;
      missed = true;
      vx = face * between2(240, 320);
      vy = -620;
      return fall();
    }
    if (trick.length) {
      const next = trick.shift();
      next.flip = !trick.length;
      set("boing", 150, () => leap(next));
      return;
    }
    trick = null;
    set("pose", 2e3, walk);
  };
  var swingSpot = (on, near, below = null) => {
    if (!on?.el || on.text || on.y + LENGTH + 70 > scrollY + innerHeight || !inView(on.y)) {
      return void 0;
    }
    const under = (below ?? ledges(on.y + 4, on.y + LENGTH + 40)).filter((one) => one.y > on.y + 3 && one.y < on.y + LENGTH + 40 && !on.el.contains(one.el));
    const spots = [];
    for (let at = on.left + 22; at <= on.right - 22; at += 30) {
      if (!under.some((one) => one.right > at - 60 && one.left < at + 60)) {
        spots.push(at);
      }
    }
    return spots.sort((a, b) => Math.abs(a - near) - Math.abs(b - near))[0];
  };
  var swingDue = () => !angry && !wish && !roam && !swing && performance.now() > swingAt && inView(y) && !navigator.webdriver;
  var swingFrom = () => {
    if (!ledge?.el) {
      return false;
    }
    const px = swingSpot(ledge, x);
    if (px === void 0) {
      return false;
    }
    const rip = Math.random() < 0.35 || wish === "rip";
    own(["swing", "rip"]);
    swing = { x: px, y, on: ledge, t: 0, amp: 0, phase: "go", end: 0, snapped: 0, rip, knots: 0, long: 0 };
    face = px < x ? -1 : 1;
    set("walk");
    return true;
  };
  var swingOn = (dt, now) => {
    const there = again(swing.on);
    if (!there || Math.abs(there.y - swing.y) > 12) {
      away2(true);
      swing = null;
      return fall();
    }
    if (swing.phase === "go") {
      x += face * 40 * dt;
      if ((swing.x - x) * face <= 0) {
        x = swing.x;
        swing.phase = "fetch";
        swing.end = now + 1300;
        face = 1;
        set("fetch-coil");
      }
    } else if (swing.phase === "fetch" && now > swing.end) {
      swing.phase = "tie";
      swing.end = now + 1300;
      x = swing.x - 18;
      set("tie");
    } else if (swing.phase === "tie") {
      if (now > swing.end) {
        swing.knots += 1;
        draw(layer, swing.x, swing.y, 0, 0, 0, swing.knots);
        if (swing.knots === 2) {
          swing.phase = "lower";
          swing.end = now + 2e3;
          face = -1;
          set("lower");
        } else {
          swing.phase = "step";
          face = 1;
          set("walk");
        }
      }
    } else if (swing.phase === "step") {
      x += 30 * dt;
      if (x >= swing.x + 18) {
        swing.phase = "tie";
        swing.end = now + 1300;
        face = -1;
        set("tie");
      }
    } else if (swing.phase === "lower") {
      x += (swing.x - x) * Math.min(1, dt * 4);
      swing.long = LENGTH * clamp2(1 - (swing.end - now) / 2e3, 0, 1);
      draw(layer, swing.x, swing.y, 0, 0, swing.long, 2);
      if (now > swing.end) {
        swing.phase = "down";
        ledge = null;
        face = 1;
        set("climb");
      }
    } else if (swing.phase === "down") {
      y += 60 * dt;
      if (y >= swing.y + LENGTH + 6) {
        y = swing.y + LENGTH + 6;
        swing.phase = "swing";
        swing.end = now + between2(8e3, 12e3);
        set("swing");
      }
    }
    if (["go", "fetch", "tie", "step", "lower", "down"].includes(swing.phase)) {
      return;
    }
    if (swing.phase === "swing" || swing.phase === "calm") {
      swing.t += dt;
      swing.amp = swing.phase === "calm" ? Math.max(0, swing.amp - dt * 0.35) : Math.min(0.62, swing.amp + dt * 0.16);
      const angle2 = swing.amp * Math.sin(swing.t * 2.7);
      draw(layer, swing.x, swing.y, angle2);
      const at = seat(swing.x, swing.y, angle2);
      x = at.x;
      y = at.y + 6;
      tilt = -angle2 * 180 / Math.PI;
      face = Math.cos(swing.t * 2.7) >= 0 ? 1 : -1;
      if (now > swing.end && swing.phase === "swing") {
        if (swing.rip) {
          swing.phase = "hang";
          swing.snapped = Math.random() < 0.5 ? -1 : 1;
          swing.end = now + between2(8e3, 12e3);
          tilt = 0;
          set("hang");
        } else {
          swing.phase = "calm";
        }
      } else if (swing.phase === "calm" && swing.amp === 0) {
        swing.phase = "climb";
        tilt = 0;
        set("climb");
      }
      return;
    }
    if (swing.phase === "hang") {
      draw(layer, swing.x, swing.y, 0, swing.snapped);
      const at = end2(swing.x, swing.y, swing.snapped);
      x = at.x + Math.sin(now / 260) * 3;
      y = at.y + 52;
      tilt = Math.sin(now / 260) * 5;
      if (now > swing.end) {
        away2(true);
        swing = null;
        vx = 0;
        vy = 0;
        fall();
        highest = y - TOO_HIGH - 60;
      }
      return;
    }
    y -= 70 * dt;
    x += (swing.x - x) * Math.min(1, dt * 6);
    if (y <= swing.y) {
      away2();
      const on = there;
      swing = null;
      y = on.y;
      land(on, false);
    }
  };
  var snack = (eager = false) => {
    const at = place2();
    const keen = wish === "cookie" || eager;
    if (!at || !keen && (!inView(y) || Math.abs(at.x - x) > 700 || at.y < y - 200 || at.y > y + 800)) {
      return false;
    }
    own(["cookie"]);
    face = at.x < x ? -1 : 1;
    set("crouch", 300, () => {
      const now = place2();
      return now ? leap({ el: null, cookie: true, spot: now.x, y: now.y }) : walk();
    });
    return true;
  };
  var munch = () => {
    ledge = { el: null, cookie: true, left: x - 10, right: x + 10, y };
    const away3 = x - scrollX < innerWidth / 2 ? 1 : -1;
    face = away3;
    if (!grab(el, 380)) {
      return walk();
    }
    el.dataset.carry = "cookie";
    layer.style.zIndex = "40";
    set("grab", 1e3, () => {
      layer.style.zIndex = "";
      set("show", 1700, () => {
        face = away3;
        ledge = null;
        if (!hop(true)) {
          vx = away3 * 230;
          vy = -460;
          fall();
        }
      });
    });
  };
  var feast = () => {
    const chew = () => {
      const more = bite(layer);
      set("munch", 700, more ? chew : () => {
        delete el.dataset.carry;
        set("full", 1600, walk);
      });
    };
    set("look", 900, () => set("munch", 400, chew));
  };
  var fiddle = (only = null) => {
    if (!ledge || !inView(y) || angry || game || climb || swing || !only && performance.now() < fiddleAt) {
      return false;
    }
    const all = {
      shove: shoveWord,
      flipper: flipOff,
      chain: pullList,
      hide: hideIn,
      drum: drumRow,
      letter: toLetter,
      lights: toSwitch
    };
    const now = performance.now();
    const names2 = only ? [only] : Object.keys(all).filter((name) => !tricks.includes(name) && (name !== "letter" || now > letterAt)).sort(() => Math.random() - 0.5);
    for (const name of names2) {
      if (all[name]()) {
        own([name]);
        fiddleAt = performance.now() + between2(6e3, 12e3);
        tricks = [name, ...tricks].slice(0, 4);
        letterAt = name === "letter" ? performance.now() + between2(9e4, 15e4) : letterAt;
        return true;
      }
    }
    return false;
  };
  var shoveWord = () => {
    const word = ledge.text && kickable(x, y, face);
    if (!word) {
      return false;
    }
    const kicked = face;
    set("kick", 1100, walk);
    setTimeout(() => {
      if (state === "kick") {
        kick(word, kicked);
      }
    }, 330);
    return true;
  };
  var flipOff = () => {
    const button3 = ledge.el;
    if (!button3 || ledge.text || !button3.matches("a, button, [role=button], input[type=submit], summary")) {
      return false;
    }
    set("crouch", 280, () => {
      flipper(button3, face);
      ledge = null;
      vx = face * between2(200, 300);
      vy = -between2(540, 640);
      fall();
    });
    return true;
  };
  var pullList = () => {
    const items = listOf(ledge.el);
    if (!items) {
      return false;
    }
    tilt = -face * 12;
    set("pull", 1600, () => {
      tilt = 0;
      walk();
    });
    chain(items, -face);
    return true;
  };
  var drumRow = () => {
    const row = rowAt(x, y, ledge.el);
    if (row) {
      set("drum", 1300, walk);
      drum(row);
      return true;
    }
    const near = rowNear(x, y);
    if (!near) {
      return false;
    }
    face = near.spot < x ? -1 : 1;
    set("crouch", 240, () => leap({ el: null, row: near.row, spot: near.spot, y: near.y }));
    return true;
  };
  var hideIn = () => {
    if (!breaks(ledge.el) || ledge.right - ledge.left < 160) {
      return false;
    }
    const on = ledge.el;
    const tween = (to, ms) => new Promise((done) => {
      const from = sunk;
      const start2 = performance.now();
      const step = (now) => {
        if (state !== "hide" || ledge?.el !== on) {
          return done(false);
        }
        const t = Math.min(1, (now - start2) / ms);
        sunk = from + (to - from) * (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);
        y = ledge.y + sunk;
        el.style.clipPath = sunk > 0.5 ? `inset(-400px -400px ${sunk.toFixed(1)}px -400px)` : "";
        return t < 1 ? requestAnimationFrame(step) : done(true);
      };
      requestAnimationFrame(step);
    });
    const pause2 = (ms) => new Promise((done) => setTimeout(() => done(state === "hide" && ledge?.el === on), ms));
    const out = () => {
      sunk = 0;
      el.style.clipPath = "";
    };
    set("hide");
    (async () => {
      const steps = [() => tween(62, 700), () => pause2(900), () => tween(24, 450), () => pause2(700), () => {
        face = -face;
        return pause2(700);
      }, () => tween(62, 350), () => {
        x = clamp2(x + face * between2(60, 140), ledge.left + 20, ledge.right - 20);
        return pause2(900);
      }, () => tween(24, 400), () => pause2(900), () => tween(0, 650)];
      for (const next of steps) {
        if (!await next()) {
          return out();
        }
      }
      out();
      walk();
    })();
    return true;
  };
  var toLetter = () => {
    const letter = letterNear(x, y);
    if (!letter) {
      return false;
    }
    face = letter.left < x ? -1 : 1;
    set("crouch", 240, () => leap({ el: null, letter, spot: letter.left + 3, y: letter.top + 58 }));
    return true;
  };
  var hangOn = (letter) => {
    const hold2 = swingLetter(letter);
    set("hang");
    const start2 = performance.now();
    const sway = () => {
      if (state !== "hang") {
        hold2?.letGo();
        return;
      }
      const t = (performance.now() - start2) / 1e3;
      y = letter.top + 58 + Math.min(1, t / 0.5) * 9;
      x = letter.left + 3 - Math.min(1, t / 0.5) * 3;
      tilt = Math.sin(t * 5) * 7;
      if (t < 2.6) {
        requestAnimationFrame(sway);
        return;
      }
      hold2?.letGo();
      tilt = 0;
      ledge = null;
      vx = 0;
      vy = 0;
      fall();
    };
    requestAnimationFrame(sway);
  };
  var toSwitch = () => {
    const at = switchSpot();
    if (!at || Math.abs(at.x - x) > 520 || at.y < y - 420 || at.y > y + 200) {
      return false;
    }
    face = at.x < x ? -1 : 1;
    set("crouch", 240, () => leap({ el: null, lamp: true, spot: at.x, y: at.y }));
    return true;
  };
  var lights = () => {
    set("click", 450, () => {
      const back = dim(layer, el, x, y);
      set("look", 900, () => set("uhoh", 1300, () => set("click", 400, () => {
        back();
        set("relief", 1100, () => {
          ledge = null;
          vx = face * 140;
          vy = -320;
          fall();
        });
      })));
    });
  };
  var liven = () => {
    if (Math.random() < 0.85 && fiddle()) {
      return void 0;
    }
    const pick = Math.random();
    if (pick < 0.22) {
      roam = { from: y, far: innerHeight * between2(1.2, 2.2) };
      course = y + innerHeight * 1.3 < floor() - 60 ? 1 : -1;
      return hop() || walk();
    }
    if (pick < 0.32 && (Math.random() < 0.5 ? bounce() : swingFrom())) {
      return;
    }
    if (pick < 0.4 && ropeUp()) {
      return;
    }
    if (pick < 0.45 && Date.now() > handsAt) {
      return handstand();
    }
    if (pick < 0.6 && hops > 1) {
      hops = 0;
      return chill();
    }
    return gest();
  };
  var calmDown = () => {
    angry = false;
    el.dataset.mood = "easy";
    set("sigh", 2e3, () => {
      setTimeout(() => {
        if (!angry && el.dataset.mood === "easy") {
          delete el.dataset.mood;
        }
      }, 1600);
      walk();
    });
  };
  var entrance = () => {
    const now = performance.now();
    if (debut || !debutAt || now < debutAt || angry || wish || roam || !inView(y)) {
      return false;
    }
    const plain = !place() && !place2();
    const tries = plain ? [() => swingFrom(), () => bounce(), () => ropeUp()] : Math.random() < 0.5 ? [() => snack(true), () => playNow()] : [() => playNow(), () => snack(true)];
    const done = tries.some((one) => one());
    if (done || now > debutAt + 2e4) {
      debut = true;
      remember({ throws });
    }
    return done;
  };
  var playNow = () => {
    showoff = true;
    if (play(true)) {
      return true;
    }
    showoff = false;
    return false;
  };
  var think = () => {
    if (entrance()) {
      return void 0;
    }
    if (!wish && !roam && performance.now() > fiddleAt && Math.random() < 0.6 && fiddle()) {
      return void 0;
    }
    if (!wish && !roam && !angry && inView(y) && performance.now() - livelyAt > between2(8e3, 14e3)) {
      return liven();
    }
    if (angry && performance.now() > calmAt) {
      return calmDown();
    }
    if (angry) {
      el.dataset.mood = performance.now() > calmAt - 9e3 ? "sulky" : "cross";
    }
    if (restless()) {
      if (hop()) {
        return;
      }
      roam.miss = (roam.miss ?? 0) + 1;
      if (roam.miss === 3) {
        course = -course;
      }
      if (roam.miss < 6) {
        return walk();
      }
      roam = null;
      roamedAt = Date.now();
      area = null;
    }
    const keen = !angry && performance.now() > playful && !!place() && inView(y);
    if (keen && (play() || GAMES.includes(wish) && hop())) {
      return;
    }
    if ((wish === "cookie" || !angry && Math.random() < 0.5) && snack()) {
      return;
    }
    if ((wish === "bounce" || wish === "fail") && bounce()) {
      return;
    }
    if ((wish === "swing" || wish === "rip") && swingFrom()) {
      return;
    }
    if (swingDue() && Math.random() < 0.6 && swingFrom()) {
      swingAt = performance.now() + between2(45e3, 9e4);
      return;
    }
    const chance = Math.random();
    if (!angry && inView(y) && chance > 0.97 && (Math.random() < 0.5 ? bounce() : swingFrom())) {
      return;
    }
    if (!angry && (wish === "rope" || chance < 0.1) && ropeUp()) {
      return;
    }
    if (chance < (angry ? 0.75 : 0.52) && hop()) {
      return;
    }
    if (angry || !inView(y) && !wish) {
      return walk();
    }
    const may = { chill: chance < 0.72 && hops > 3, kiss: chance >= 0.72 && chance < 0.86 && Date.now() > kissAt, hands: chance >= 0.72 && chance < 0.86 && Date.now() > handsAt };
    if (may.chill) {
      hops = 0;
      chill();
    } else if (may.kiss) {
      kiss();
    } else if (may.hands) {
      handstand();
    } else if (chance < 0.86) {
      walk();
    } else if (chance < 0.89) {
      set("look", between2(1400, 2400), walk);
    } else if (chance < 0.97 && performance.now() > gestureAt) {
      gest();
    } else if (chance < 0.97) {
      walk();
    } else {
      face = -face;
      walk();
    }
  };
  var goesOn = () => ledges(y - 6, y + 6).find((one) => one.el !== ledge.el && (face > 0 ? one.left > ledge.left && one.left - x < 26 && one.right > x + 20 : one.right < ledge.right && x - one.right < 26 && one.left < x - 20));
  var pause = () => {
    const pick = Math.random();
    if (pick < 0.3 && fiddle()) {
      return;
    }
    if (pick < 0.55) {
      gest();
      return;
    }
    if (pick < 0.75) {
      chill();
      return;
    }
    set("look", between2(1400, 3e3), () => {
      face = Math.random() < 0.5 ? -1 : 1;
      walk();
    });
  };
  var stride = (dt, now) => {
    const sulking = state === "stomp" || state === "hands";
    const fleeing = state === "flee";
    if (state === "walk") {
      const room = face > 0 ? ledge.right - 12 - x : x - ledge.left - 12;
      const target = (ledge.text ? 0.72 : hurry) * (room < 28 || now > decide - 350 ? 0.4 : 1);
      pace += (target - pace) * Math.min(1, dt * (target < pace ? 7 : 3.2));
      rate(Math.max(0.15, pace));
    }
    x += face * (fleeing ? 230 : state === "hands" ? 21 : sulking ? 50 : angry ? 66 : GAITS[el.dataset.gait] * pace) * dt;
    if (x > ledge.right - 12 ? face > 0 : x < ledge.left + 12 && face < 0) {
      const on = goesOn();
      if (on) {
        ledge = on;
        y = on.y;
      } else if (fleeing) {
        if (!hop(true)) {
          vx = face * 190;
          vy = -330;
          x += face * 14;
          fall();
        }
      } else if (state === "walk" && !angry && !wish && !roam && !navigator.webdriver && now > teeterAt && Math.random() < 0.45) {
        teeterAt = now + between2(9e3, 22e3);
        x = clamp2(x, ledge.left + 10, Math.max(ledge.left + 10, ledge.right - 10));
        pace = 0;
        set("teeter", between2(1300, 1900), () => {
          if (Math.random() < 0.5 && hop()) {
            return;
          }
          face = -face;
          walk();
        });
      } else if (sulking || !(Math.random() < (angry ? 0.95 : 0.85) && hop())) {
        x = clamp2(x, ledge.left + 12, Math.max(ledge.left + 12, ledge.right - 12));
        face = -face;
        turns += 1;
        if (!sulking && !angry && !wish && !roam && (turns >= 2 || ledge.right - ledge.left < 220)) {
          turns = 0;
          pause();
        }
      }
    } else if (!sulking && !fleeing && ledge.text && now > textUntil && !roam && !wish) {
      textUntil = now + 1500;
      if (!hop()) {
        if (ledge.heading) {
          leaving = { el: ledge.el, until: now + 900 };
          vx = face * 120;
          vy = -240;
          fall();
        } else {
          think();
        }
      }
    } else if (!sulking && !fleeing && now > decide) {
      think();
    }
  };
  var fly2 = (dt) => {
    const before = y;
    vy = Math.min(vy + GRAVITY * dt, 1700);
    x += vx * dt;
    y += vy * dt;
    if (state === "flip-air") {
      const part = clamp2((performance.now() - goal.start) / 1e3 / goal.time, 0, 1);
      el.style.setProperty("--spin", `${(face * 360 * part).toFixed(0)}deg`);
      if (vy > 0 && y >= goal.y) {
        el.style.setProperty("--spin", "0deg");
        x = goal.spot;
        land(again(goal) ?? goal, false);
      }
      return;
    }
    if (state === "jump") {
      tilt = clamp2(vx * 0.05, -16, 16) * clamp2(-vy / 450, -0.5, 1);
      el.style.setProperty("--air", clamp2(vy / 600, -1, 1).toFixed(2));
      el.style.setProperty("--stretch", Math.min(0.13, Math.abs(vy) / 5e3).toFixed(3));
    }
    if (state === "jump" && goal.cookie) {
      const at = place2();
      if (!at) {
        return fall();
      }
      if (vy > 0 && y >= at.y) {
        if (Math.abs(x - at.x) > 40) {
          return fall();
        }
        x = at.x;
        y = at.y;
        vx = vy = tilt = 0;
        goal = null;
        return munch();
      }
      return;
    }
    if (state === "jump" && (goal.letter || goal.lamp || goal.row)) {
      if (vy > 0 && y >= goal.y) {
        x = goal.spot;
        y = goal.y;
        vx = vy = tilt = 0;
        const to = goal;
        goal = null;
        ledge = { el: null, left: x - 2, right: x + 2, y };
        if (to.row) {
          set("drum", 1300, fall);
          drum(to.row);
          return void 0;
        }
        return to.letter ? hangOn(to.letter) : lights();
      }
      return;
    }
    if (state === "jump" && goal.toy) {
      const at = place();
      if (!at) {
        return fall();
      }
      if (vy > 0 && y >= at.y) {
        return Math.abs(x - at.x) < 70 ? board(at) : fall();
      }
      return;
    }
    if (state === "jump") {
      if (vy > 0 && y >= goal.y) {
        x = goal.spot;
        land(again(goal) ?? goal, false);
      }
      return;
    }
    highest = Math.min(highest, y);
    tilt += vx * dt * 0.35;
    if (vy > 150) {
      tilt += (Math.round(tilt / 360) * 360 - tilt) * Math.min(1, dt * 4);
    }
    if (missed && y > scrollY + innerHeight + 40) {
      missed = false;
      dust(layer, clamp2(x, scrollX + 30, scrollX + width() - 30), scrollY + innerHeight);
      set("away");
      el.hidden = true;
      setTimeout(knock, between2(15e3, 3e4));
      return;
    }
    if (missed) {
      return;
    }
    if (x < scrollX - 34 || x > scrollX + width() + 34) {
      if (dropped && Math.abs(vx) > 420) {
        return leave();
      }
      x = clamp2(x, scrollX - 30, scrollX + width() + 30);
      vx = -vx * (dropped ? 0.5 : 0.35);
    }
    const button3 = vy > 0 && Math.abs(vx) < THROW && place();
    if (button3 && before <= button3.y + 30 && y >= button3.y && Math.abs(x - button3.x) < 60) {
      dropped = false;
      y = button3.y;
      return board(button3);
    }
    if (Math.abs(vx) < THROW) {
      vx *= 1 - 1.6 * dt;
      const hit2 = vy > 0 && ledges(before - 1, y, true).filter((one) => x > one.left - 8 && x < one.right + 8 && !(one.el === leaving?.el && performance.now() < leaving.until)).sort((a, b) => a.y - b.y)[0];
      if (hit2) {
        x = clamp2(x, hit2.left + 8, hit2.right - 8);
        return land(hit2, true);
      }
    }
    if (y >= floor()) {
      y = floor();
      land({ el: null, left: scrollX + 24, right: scrollX + width() - 24, y }, true);
    }
  };
  var follow = () => {
    if (!ledge?.el) {
      return;
    }
    const now = again(ledge);
    if (!now || x < now.left - 30 || x > now.right + 30) {
      return fall();
    }
    ledge = now;
    y = now.y + sunk;
  };
  var perch = () => {
    if (!ledge?.cookie) {
      return;
    }
    const one = button2()?.getBoundingClientRect();
    if (!one?.width) {
      return fall();
    }
    x = one.left + one.width / 2 + scrollX;
    y = one.top + 3 + scrollY;
  };
  var ride = (now) => {
    if (!springy || !ledge) {
      springy = null;
      return;
    }
    const t = (now - springy.start) / 1e3;
    y = ledge.y + (springy.text ? textSag(t, springy.depth) : sag(t, springy.depth));
    if (t >= (springy.text ? TEXT_GIVE : GIVE)) {
      y = ledge.y;
      springy = null;
    }
  };
  var QUIET = ["walk", "look", "bored", "game", "read", "yawn", "drowsy", "nap"];
  var crack2 = (dt) => {
    if (!breaks(ledge?.el) || !QUIET.includes(state) || layer.querySelector("[data-monster-hole]")) {
      return;
    }
    if (wish !== "break" && !(Date.now() > breakAt && Math.random() < dt / 30)) {
      return;
    }
    own(["break"]);
    const under = ledge.el;
    breakAt = Date.now() + between2(3e5, 6e5);
    repair = { path: location.pathname, n: numberOf(under) };
    remember({ throws });
    tilt = 0;
    shake(under);
    set("uhoh", 1100, () => {
      const n = numberOf(under);
      crumble(under, layer, () => {
        const fix = { path: location.pathname, n, seed: Math.floor(between2(1, 2147483646)) };
        repair = null;
        patched = [...patched.filter((one) => one.path !== fix.path || one.n !== n), fix].slice(-12);
        patches(layer, [fix]);
        remember({ throws });
      });
      vx = 0;
      vy = -40;
      fall();
    });
  };
  var beware = () => {
    if (drops >= WARY && Date.now() > waryUntil) {
      drops = 0;
      remember({ throws });
      if (state === "flee") {
        set("look", 900, walk);
      }
    }
    if (drops < WARY || !mouse) {
      return;
    }
    const dx = x - scrollX - mouse.x;
    const far = Math.hypot(dx, y - scrollY - 28 - mouse.y);
    if (state === "flee") {
      if (far > 260) {
        set("look", 1100, walk);
      }
    } else if (CALM.includes(state) && far < (state === "nap" ? 48 : 150)) {
      face = dx < 0 ? -1 : 1;
      tilt = 0;
      set("flee");
    }
  };
  var pendulum = (by, px, py, dt) => {
    const step = Math.max(dt, 8e-3);
    const pvx = by.pvx + ((px - by.px) / step - by.pvx) * Math.min(1, dt * 18);
    const pvy = by.pvy + ((py - by.py) / step - by.pvy) * Math.min(1, dt * 18);
    const ax = clamp2((pvx - by.pvx) / step, -12e3, 12e3);
    const ay = clamp2((pvy - by.pvy) / step, -12e3, 12e3);
    Object.assign(by, { px, py, pvx, pvy });
    by.r += ((by.rest ?? by.r) - by.r) * Math.min(1, dt * 8);
    const pull = (-(GRAVITY + ay) * Math.sin(by.th) - ax * Math.cos(by.th)) / by.r * 0.55 - 5 * by.w;
    by.w = clamp2(by.w + pull * dt, -14, 14);
    by.th = clamp2(by.th + by.w * dt, by.base - 1.3, by.base + 1.3);
    x = px + by.r * Math.sin(by.th);
    y = py + by.r * Math.cos(by.th);
    tilt = (by.base - by.th) * 57.3;
    return Math.hypot(pvx, pvy);
  };
  var dangle = (dt) => {
    const speed2 = pendulum(hand, hand.x + scrollX, hand.y + scrollY, dt);
    rate(1 + Math.min(1.5, speed2 / 900));
  };
  var holdAt = (px, py, rest2 = null) => {
    if (!rest2 && Math.hypot(x - px, y - py) > 64) {
      return { r: 34, rest: null, th: 0, w: 0, base: 0, px, py, pvx: 0, pvy: 0 };
    }
    const r = Math.max(16, Math.hypot(x - px, y - py));
    const th = Math.atan2(x - px, y - py);
    return { r, rest: rest2, th, w: 0, base: rest2 ? 0 : th + tilt / 57.3, px, py, pvx: 0, pvy: 0 };
  };
  var press = () => {
    if (state !== "walk" || el.dataset.gait !== "skip") {
      return 1;
    }
    const run = el.querySelector(".m-all")?.getAnimations().find((one) => one.animationName === "m-skip");
    const part = run?.effect?.getComputedTiming().progress;
    if (typeof part !== "number") {
      return 1;
    }
    if (part > 0.95) {
      return 1.9;
    }
    return part < 0.22 ? 1.9 - part / 0.22 * 0.9 : 0;
  };
  var BLINKS = ["walk", "look", "wave", "dance", "bow", "flex", "scratch", "teeter", "watch", "tug", "brush", "land", "flee", "stomp", "glare", "peek", "kiss", "puzzled", "cling"];
  var blink = (now) => {
    if (now < blinkAt) {
      return;
    }
    blinkAt = now + between2(1800, 6500);
    if (!BLINKS.includes(state)) {
      return;
    }
    const twice = Math.random() < 0.18;
    el.querySelector(".m-lids")?.animate(twice ? [{ transform: "scaleY(0)" }, { transform: "scaleY(1.9)", offset: 0.2 }, { transform: "scaleY(0)", offset: 0.45 }, { transform: "scaleY(1.9)", offset: 0.7 }, { transform: "scaleY(0)" }] : [{ transform: "scaleY(0)" }, { transform: "scaleY(1.9)", offset: 0.45 }, { transform: "scaleY(0)" }], { duration: twice ? 430 : 170 });
  };
  var GAZERS = ["walk", "look", "wave", "teeter", "watch", "tug", "grip", "held", "bored", "bow", "flex", "land", "brush", "peek", "glare", "flee", "stomp", "puzzled", "cling", "giggle"];
  var eyes = (now) => {
    if (now - gazeAt < 90) {
      return;
    }
    gazeAt = now;
    if (now % 1e3 < 90) {
      film = [...document.querySelectorAll("video")].find((one) => !one.paused && !one.ended && one.getBoundingClientRect().width > 80) ?? null;
    }
    let to = null;
    if (grip) {
      to = { x: grip.fx, y: grip.fy };
    } else if (gaze && now < gaze.until) {
      to = gaze;
    } else if (mouse && now - mouseAt < 4e3 && Math.hypot(mouse.x + scrollX - x, mouse.y + scrollY - y + 34) < 300) {
      to = { x: mouse.x + scrollX, y: mouse.y + scrollY };
    } else if (film) {
      const box2 = film.getBoundingClientRect();
      const at = { x: box2.left + box2.width / 2 + scrollX, y: box2.top + box2.height / 2 + scrollY };
      to = Math.hypot(at.x - x, at.y - y) < 700 ? at : null;
    }
    let gx = 0;
    let gy = 0;
    if (to && GAZERS.includes(state)) {
      const dx = to.x - x;
      const dy = to.y - (y - 34);
      const far = Math.hypot(dx, dy) || 1;
      gx = dx / far * 2.6 * (el.dataset.gait === "moon" && state === "walk" ? -face : face);
      gy = dy / far * 2.2;
    }
    el.style.setProperty("--gx", gx.toFixed(2));
    el.style.setProperty("--gy", gy.toFixed(2));
  };
  var hold = (dt, now) => {
    const fast = now - scrolled.at < 120 && Math.abs(scrolled.v) > 2200;
    if (fast && !wish && !navigator.webdriver && ledge && ["walk", "look", "bored", "watch"].includes(state) && inView(y)) {
      pace = 0;
      set("cling");
    }
    if (state !== "cling") {
      return;
    }
    tilt += (clamp2((now - scrolled.at < 120 ? scrolled.v : 0) * 4e-3, -14, 14) - tilt) * Math.min(1, dt * 6);
    if (now - scrolled.at > 380) {
      tilt = 0;
      set("brush", 1200, walk);
    }
  };
  var selected = () => {
    const now = performance.now();
    if (!ledge?.text || now < slipAt || !["walk", "look", "bored"].includes(state)) {
      return;
    }
    const chosen2 = getSelection();
    if (!chosen2 || chosen2.isCollapsed || !chosen2.rangeCount || !chosen2.getRangeAt(0).intersectsNode(ledge.el)) {
      return;
    }
    slipAt = now + 6e3;
    pace = 0;
    set("puzzled", 1400, () => {
      if (Math.random() < 0.55) {
        vx = face * 80;
        vy = -150;
        tilt = 0;
        fall();
      } else {
        walk();
      }
    });
  };
  var typed = (event) => {
    const field = event.target;
    if (!(field instanceof HTMLElement) || !field.matches("input, textarea, [contenteditable]") || !ledge || wish) {
      return;
    }
    if (!["walk", "look", "bored", "watch"].includes(state)) {
      return;
    }
    const box2 = field.getBoundingClientRect();
    const at = { x: box2.left + Math.min(box2.width / 2, 60) + scrollX, y: box2.top + box2.height / 2 + scrollY };
    if (Math.hypot(at.x - x, at.y - y) > 520) {
      return;
    }
    face = at.x < x ? -1 : 1;
    gaze = { ...at, until: performance.now() + 2600 };
    if (state === "watch") {
      until = performance.now() + 2600;
    } else {
      pace = 0;
      set("watch", 2600, walk);
    }
  };
  var FINE = matchMedia("(hover: hover) and (pointer: fine)");
  var ARROW = '<svg viewBox="0 0 12 19" width="12" height="19"><path d="M.5.5v15.6l3.7-3.6 2.4 5.6 2.4-1-2.4-5.5h5.1z" fill="#000" stroke="#fff" stroke-width="1" stroke-linejoin="round"/></svg>';
  var covets = (now) => {
    if (grip || hand || !mouse || !FINE.matches || drops >= WARY || angry || roam || !ledge || !["walk", "look", "bored"].includes(state)) {
      return false;
    }
    if (wish !== "pointer" && (wish || navigator.webdriver || now < pointerAt)) {
      return false;
    }
    if (now - mouseAt < 650 || now - mouseAt > 5e3) {
      return false;
    }
    const mx = mouse.x + scrollX;
    const my = mouse.y + scrollY;
    if (Math.abs(mx - x) > 64 || my > y - 20 || my < y - 120) {
      return false;
    }
    const under = document.elementFromPoint(mouse.x, mouse.y);
    if (!under || under.closest("a, button, input, select, textarea, label, summary, [contenteditable], [role=button], [tabindex]") && !under.closest(".monster-layer, .monster-root")) {
      return false;
    }
    if (!getSelection()?.isCollapsed) {
      return false;
    }
    own(["pointer"]);
    pointerAt = now + between2(7e4, 15e4);
    face = mx < x ? -1 : 1;
    pace = 0;
    const was = mouseAt;
    set("reach", 520, () => {
      if (!mouse || mouseAt !== was) {
        return set("look", 900, walk);
      }
      take();
    });
    return true;
  };
  var take = () => {
    const now = performance.now();
    grip = { fx: mouse.x + scrollX, fy: mouse.y + scrollY, start: now, moved: 0, still: now, off: { x: 0, y: 0 }, from: { x: mouse.x, y: mouse.y }, by: null };
    document.documentElement.classList.add("monster-pointer");
    fake = document.createElement("b");
    fake.className = "monster-pointer-fake";
    fake.innerHTML = ARROW;
    layer.append(fake);
    set("tug");
  };
  var giveBack = () => {
    if (!grip) {
      return;
    }
    grip = null;
    fake?.remove();
    fake = null;
    document.documentElement.classList.remove("monster-pointer");
  };
  var loseGrip = () => {
    const by = grip?.by;
    giveBack();
    if (by) {
      vx = clamp2(by.pvx * 0.6, -900, 900);
      vy = clamp2(by.pvy * 0.6, -900, 600);
      dropped = false;
      return fall();
    }
    tilt = 0;
    vx = -face * 70;
    vy = -180;
    return fall();
  };
  var tugOn = (dt, now) => {
    const rx = mouse ? mouse.x + scrollX : grip.fx;
    const ry = mouse ? mouse.y + scrollY : grip.fy;
    if (state === "tug") {
      const moved = mouse ? Math.hypot(mouse.x - grip.from.x, mouse.y - grip.from.y) : 999;
      if (moved > 24) {
        const speed2 = mouse?.v ?? 0;
        if (speed2 > 1400 && Math.random() < 0.5) {
          return loseGrip();
        }
        grip.by = holdAt(grip.fx, grip.fy, 55);
        grip.off = { x: grip.fx - rx, y: grip.fy - ry };
        grip.still = now;
        grip.hung = now;
        ledge = null;
        lift();
        set("grip");
        return void 0;
      }
      if (now - grip.start > 5500) {
        giveBack();
        tilt = 0;
        return set("wave", 1700, walk);
      }
      const t = (now - grip.start) / 1e3;
      const jerk = Math.max(0, Math.sin(t * 9)) ** 3;
      const handX = x + face * 20;
      const handY = y - 56;
      const want = Math.min(1, t / 1.2) * (0.6 + 0.4 * jerk);
      const dx = (handX - rx) * want;
      const dy = (handY - ry) * want;
      const far = Math.hypot(dx, dy);
      const cap = far > 40 ? 40 / far : 1;
      grip.fx = rx + dx * cap;
      grip.fy = ry + dy * cap;
      tilt = -face * (5 + 7 * jerk);
    } else {
      grip.off.x *= 1 - Math.min(1, dt * 3);
      grip.off.y *= 1 - Math.min(1, dt * 3);
      grip.fx = rx + grip.off.x;
      grip.fy = ry + grip.off.y;
      const speed2 = pendulum(grip.by, grip.fx, grip.fy, dt);
      rate(1 + Math.min(1.5, speed2 / 900));
      if (speed2 > 60) {
        grip.still = now;
      }
      const chance = dt * (0.12 + clamp2((speed2 - 700) / 1600, 0, 3));
      if (Math.random() < chance || now - grip.still > 1600 || now - grip.hung > 7e3) {
        return loseGrip();
      }
    }
    fake.style.transform = `translate3d(${grip.fx.toFixed(1)}px, ${grip.fy.toFixed(1)}px, 0)`;
    return void 0;
  };
  var free = (event) => {
    if (!grip) {
      return;
    }
    if (event?.type === "pointerdown" && mouse && Math.hypot(grip.fx - scrollX - mouse.x, grip.fy - scrollY - mouse.y) > 6) {
      event.preventDefault();
      event.stopPropagation();
      swallow = performance.now() + 600;
    }
    if (state === "grip") {
      return loseGrip();
    }
    giveBack();
    tilt = 0;
    return set("look", 900, walk);
  };
  var tick = (now) => {
    const dt = Math.min(0.05, (now - last2) / 1e3);
    last2 = now;
    let treading = false;
    if (state === "away" || gone) {
      giveBack();
      lift();
      return;
    }
    if (grip && (state === "tug" || state === "grip")) {
      tugOn(dt, now);
    } else if (grip) {
      giveBack();
    }
    if (state === "held") {
      dangle(dt);
    } else if (state === "grip" || state === "tug") {
    } else if (state === "jump" || state === "fall" || state === "flip-air") {
      fly2(dt);
    } else if (swing) {
      swingOn(dt, now);
    } else if (climb) {
      climbOn(dt, now);
    } else if (game) {
      playOn(dt, now);
    } else {
      if (now - looked > 250 && state !== "peek" && state !== "glare") {
        looked = now;
        follow();
      }
      if (!debut && !debutAt && !el.hidden && inView(y) && !navigator.webdriver) {
        debutAt = now + between2(4e3, 1e4);
      }
      ride(now);
      if (ledge?.text && !springy && state !== "kick") {
        treading = true;
        y = ledge.y + tread(x, ledge, dt, press());
      }
      perch();
      beware();
      crack2(dt);
      hold(dt, now);
      covets(now);
      if (until && now > until) {
        until = 0;
        then?.();
      } else if (state === "walk" && debutAt && !debut && now > debutAt && entrance()) {
      } else if (state === "walk" && now > swingTry && (swingTry = now + 1e3) && swingNow()) {
      } else if (state === "walk" || state === "stomp" || state === "flee" || state === "hands") {
        stride(dt, now);
        if (ledge?.el?.closest?.("header") && now - keyAt > 90) {
          keyAt = now;
          key(x, y);
        }
      } else if (state === "peek") {
        x += face * 17 * dt * (Math.sin(now / 170) > -0.2 ? 1.5 : 0);
      }
    }
    if (!treading) {
      lift(true);
    }
    blink(now);
    eyes(now);
    paint2();
    requestAnimationFrame(tick);
  };
  var grab2 = (event) => {
    if (event.button > 0 || state === "away") {
      return;
    }
    event.preventDefault();
    el.setPointerCapture(event.pointerId);
    if (swing) {
      rescued = swing.phase === "hang";
      away2(swing.phase === "hang");
      swing = null;
    }
    trick = null;
    missed = false;
    hand = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      trail: [],
      start: performance.now(),
      from: [event.clientX, event.clientY],
      was: ledge,
      touch: event.pointerType === "touch",
      ...holdAt(event.clientX + scrollX, event.clientY + scrollY)
    };
    ledge = null;
    goal = null;
    angry = false;
    delete el.dataset.mood;
    set("held");
  };
  var drag = (event) => {
    if (hand?.id !== event.pointerId) {
      return;
    }
    hand.x = event.clientX;
    hand.y = event.clientY;
    const now = performance.now();
    hand.trail = [...hand.trail.filter((one) => now - one.t < 110), { t: now, x: event.clientX, y: event.clientY }];
  };
  var release = (event) => {
    if (hand?.id !== event.pointerId) {
      return;
    }
    const { trail, x: handX, start: start2, from, was, touch } = hand;
    const now = performance.now();
    const recent = trail.filter((one) => now - one.t < 130);
    const first = recent[0];
    const time = recent.length > 1 ? Math.max(0.016, (recent[recent.length - 1].t - first.t) / 1e3) : 0;
    vx = time ? clamp2((recent[recent.length - 1].x - first.x) / time, -2600, 2600) : 0;
    vy = time ? clamp2((recent[recent.length - 1].y - first.y) / time, -1500, 1200) : 0;
    const tapped2 = now - start2 < 260 && Math.hypot(event.clientX - from[0], event.clientY - from[1]) < 8;
    hand = null;
    if (tapped2 && was && touch && again(was)) {
      ledge = again(was);
      y = ledge.y;
      x = clamp2(x, ledge.left + 12, Math.max(ledge.left + 12, ledge.right - 12));
      vx = vy = tilt = 0;
      return set("giggle", 1e3, () => {
        face = Math.random() < 0.5 ? -1 : 1;
        walk();
      });
    }
    if (tapped2 && was) {
      y = was.y;
      vx = 0;
      vy = -420;
      tilt = 0;
      return fall();
    }
    if (handX < 14 || handX > width() - 14) {
      vx = (handX < 14 ? -1 : 1) * Math.max(Math.abs(vx), 900);
    }
    face = vx < 0 ? -1 : 1;
    dropped = true;
    fall();
  };
  var stage = () => {
    const within = (from, to) => ledges(scrollY + innerHeight * from, scrollY + innerHeight * to).filter((one) => one.right - one.left > 120);
    const reach = (list) => list.filter((one) => Math.min(one.left - scrollX, scrollX + width() - one.right) < 260);
    const middle = reach(within(0.35, 0.88));
    const near = middle.length ? middle : reach(within(0.15, 0.95)).length ? reach(within(0.15, 0.95)) : within(0.15, 0.95);
    if (near.length) {
      return near[Math.floor(Math.random() * near.length)];
    }
    return ledges(scrollY + 60, scrollY + innerHeight)[0] ?? (inView(floor() - 10) ? { el: null, left: scrollX + 24, right: scrollX + width() - 24, y: floor() } : null);
  };
  var enter = (to) => {
    const left = (to.left + to.right) / 2 < scrollX + width() / 2;
    face = left ? 1 : -1;
    el.hidden = false;
    last2 = performance.now();
    const side = left ? scrollX : scrollX + width();
    const spot = clamp2(side + face * between2(90, 240), to.left + 14, to.right - 14);
    const come = () => leap({ ...to, spot });
    if (angry) {
      x = side - face * 26;
      y = to.y;
      tilt = face * 9;
      set("peek", 2600, () => set("glare", 2300, () => {
        tilt = 0;
        come();
      }));
    } else {
      x = side - face * 30;
      y = to.y - 20;
      come();
    }
    paint2();
    requestAnimationFrame(tick);
  };
  var hideout = () => {
    const away3 = ledges(0, floor()).filter((one) => !inView(one.y) && one.right - one.left > 120 && !one.text);
    const to = away3[Math.floor(Math.random() * away3.length)];
    if (!to) {
      return false;
    }
    x = between2(to.left + 20, to.right - 20);
    y = to.y;
    ledge = to;
    face = Math.random() < 0.5 ? -1 : 1;
    el.hidden = false;
    roamedAt = Date.now();
    last2 = performance.now();
    walk();
    paint2();
    requestAnimationFrame(tick);
    return true;
  };
  var knock = () => {
    if (sneak && !angry && !document.hidden) {
      sneak = false;
      if (hideout()) {
        return;
      }
    }
    const to = !document.hidden && stage();
    if (to) {
      enter(to);
    } else {
      setTimeout(knock, 1500);
    }
  };
  var prepared = null;
  var prepare = () => {
    if (host.banned?.()) {
      return false;
    }
    const asked = new URLSearchParams(location.search).get("monster");
    if (asked === "break") {
      remember({ throws: 0, play: "break", sneak: false });
    } else if (asked !== null) {
      remember({});
    }
    const past = memory();
    if (past.home) {
      return false;
    }
    throws = past.throws ?? 0;
    drops = past.drops ?? 0;
    waryUntil = past.waryUntil ?? (drops >= WARY ? Date.now() + 6e4 : 0);
    kissAt = past.kissAt ?? Date.now() + between2(6e4, 15e4);
    breakAt = past.breakAt ?? Date.now() + between2(9e4, 24e4);
    wear = past.wear ?? null;
    debut = past.debut ?? false;
    swingAt = performance.now() + between2(15e3, 35e3);
    wearAt = past.wearAt ?? Date.now() + between2(4e4, 15e4);
    if (host.shy && !Object.keys(past).length) {
      remember({ throws });
      return false;
    }
    patched = past.patched ?? [];
    if (past.repair?.path === location.pathname) {
      const fix = past.repair;
      patched = [...patched.filter((one) => one.path !== fix.path || one.n !== fix.n), { ...fix, seed: Math.floor(between2(1, 2147483646)) }].slice(-12);
      const { repair: done, ...rest2 } = past;
      remember(rest2);
    } else if (past.repair) {
      repair = past.repair;
    }
    handsAt = Date.now() + between2(15e3, 45e3);
    wish = past.play ?? null;
    sneak = !wish && (past.sneak ?? (!navigator.webdriver && Math.random() < host.sneak));
    playful = GAMES.includes(wish) ? 0 : performance.now() + between2(12e3, 3e4);
    gestureAt = wish ? 0 : performance.now() + between2(8e3, 2e4);
    livelyAt = performance.now();
    if (!past.back) {
      remember({ throws });
    }
    layer = document.createElement("div");
    layer.className = "monster-layer";
    layer.setAttribute("aria-hidden", "true");
    layer.innerHTML = `<div class="monster" data-monster hidden>${drawing_default}<b class="monster-words">#@%&amp;*!</b><b class="monster-q">?</b></div>`;
    el = layer.firstElementChild;
    el.dataset.wear = wear ?? "";
    host.mount(layer);
    patches(layer, patched);
    return past;
  };
  var ASKED = {
    break: (one) => breaks(one.el),
    hide: (one) => breaks(one.el) && one.right - one.left >= 160,
    shove: (one) => one.text,
    flipper: (one) => one.el.matches("a, button, [role=button], input[type=submit], summary"),
    chain: (one) => Boolean(listOf(one.el)),
    drum: null,
    letter: null,
    swing: (one) => swingSpot(one, one.left) !== void 0,
    rip: (one) => swingSpot(one, one.left) !== void 0,
    rope: null,
    bounce: null,
    pointer: null,
    kiss: null,
    hands: null,
    dress: null,
    ...Object.fromEntries([...PASTIMES, ...Object.keys(GESTURES), ...COSTUMES].map((name) => [name, null]))
  };
  var names = () => Object.keys(ASKED);
  var later = 0;
  var ask = (name) => {
    if (gone || !el || !(name in ASKED) || state === "away" || hand || swing || climb || grip) {
      return false;
    }
    angry = false;
    delete el.dataset.mood;
    wish = name;
    setTimeout(() => own([name]), 25e3);
    if (!CALM.includes(state)) {
      clearTimeout(later);
      later = setTimeout(() => wish === name && ask(name), 300);
      return true;
    }
    lift();
    sunk = 0;
    tilt = 0;
    until = 0;
    const fits = ASKED[name];
    if (inView(y) && ledge && (!fits || ledge.el && fits(ledge))) {
      walk();
      return true;
    }
    const seen = ledges(scrollY + 80, scrollY + innerHeight - 30).filter((one) => one.right - one.left > 60 && one.el !== ledge?.el);
    const good = fits ? seen.filter(fits) : seen;
    const to = good[Math.floor(Math.random() * good.length)];
    if (!to) {
      own([name]);
      return false;
    }
    if (!inView(y)) {
      ledge = null;
      face = Math.random() < 0.5 ? -1 : 1;
      x = face > 0 ? scrollX + 6 : scrollX + width() - 6;
      y = to.y - 20;
    }
    leap({ ...to, spot: clamp2(x + face * between2(40, 200), to.left + 20, to.right - 20) });
    return true;
  };
  var goodbye = () => {
    el.classList.add("m-gone");
    setTimeout(() => {
      gone = true;
      layer.remove();
    }, 900);
  };
  var start = () => {
    prepared ??= prepare();
    if (!prepared) {
      return;
    }
    const past = prepared;
    host.farewell?.(goodbye);
    const fit = () => {
      layer.style.height = `${Math.floor(floor() + 6)}px`;
    };
    fit();
    survey(y);
    const idle = window.requestIdleCallback ?? ((run) => setTimeout(run, 50));
    setInterval(() => document.hidden || idle(() => {
      if (!gone) {
        survey(y);
        fit();
      }
    }), 6e3);
    addEventListener("resize", () => {
      fit();
      x = clamp2(x, scrollX + 20, scrollX + width() - 20);
    });
    addEventListener("pointermove", (event) => {
      const now = performance.now();
      const v = mouse && now > mouseAt ? Math.hypot(event.clientX - mouse.x, event.clientY - mouse.y) / Math.max(8e-3, (now - mouseAt) / 1e3) : 0;
      const before = now - mouseAt < 150 ? mouse?.v ?? 0 : 0;
      mouse = event.pointerType === "mouse" ? { x: event.clientX, y: event.clientY, v: before * 0.6 + v * 0.4 } : null;
      mouseAt = now;
    }, { passive: true });
    document.documentElement.addEventListener("pointerleave", () => {
      mouse = null;
      free();
    });
    addEventListener("pointerdown", (event) => {
      if (grip) {
        return free(event);
      }
      if (!event.composedPath().includes(el)) {
        gaze = { x: event.clientX + scrollX, y: event.clientY + scrollY, until: performance.now() + 1400 };
      }
      return void 0;
    }, true);
    addEventListener("click", (event) => {
      if (performance.now() < swallow) {
        swallow = 0;
        event.preventDefault();
        event.stopPropagation();
      }
    }, true);
    addEventListener("keydown", () => free(), true);
    addEventListener("wheel", () => free(), { passive: true, capture: true });
    addEventListener("blur", () => free());
    document.addEventListener("visibilitychange", () => free());
    addEventListener("scroll", (event) => {
      if (event.target !== document) {
        looked = 0;
        return;
      }
      const now = performance.now();
      const v = (scrollY - scrolled.y) / Math.max(0.016, (now - scrolled.at) / 1e3);
      scrolled = { at: now, y: scrollY, v: now - scrolled.at < 200 ? scrolled.v * 0.5 + v * 0.5 : 0 };
    }, { passive: true, capture: true });
    document.addEventListener("selectionchange", selected);
    document.addEventListener("input", typed, true);
    el.addEventListener("pointerdown", grab2);
    el.addEventListener("pointermove", drag);
    el.addEventListener("pointerup", release);
    el.addEventListener("pointercancel", release);
    el.addEventListener("dragstart", (event) => event.preventDefault());
    if (past.back) {
      stayOut(past);
    } else {
      knock();
    }
  };

  // src/index.js
  var SETTINGS = ["skip", "breaks", "film", "trampoline", "cookie", "lamp", "shy", "sneak", "mend", "reach", "surface", "main"];
  var calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  var running = false;
  var LittleMonster = {
    version: "1.0.0",
    /**
     * Lets it loose. `options`: the settings of host.js, `except` (a selector: on a page that has it, the monster stays away) and
     * `force` (also for people who asked their system for less motion: only after a click of their own).
     */
    start(options = {}) {
      if (running || !document.body || calm() && !options.force || options.except && document.querySelector(options.except)) {
        return false;
      }
      for (const name of SETTINGS) {
        if (name in options) {
          host[name] = options[name];
        }
      }
      if (options.breaks === false) {
        host.breaks = ".monster-breaks-nothing";
      }
      running = true;
      start();
      return true;
    },
    /** One of `tricks`. False when it cannot at the moment. */
    play(trick2) {
      return running && ask(trick2);
    },
    /** Sends it home until the page is loaded again. */
    stop() {
      if (running) {
        goodbye();
        setTimeout(() => host.unmount(), 1e3);
      }
    },
    get tricks() {
      return names();
    },
    get running() {
      return running;
    }
  };
  if (!window.LittleMonster) {
    window.LittleMonster = LittleMonster;
    const own2 = document.currentScript;
    if (own2?.hasAttribute("data-auto")) {
      const options = {};
      for (const [name, value] of Object.entries(own2.dataset)) {
        if (SETTINGS.includes(name) || name === "except") {
          options[name] = value === "false" ? false : value === "true" ? true : /^\d+(\.\d+)?$/.test(value) ? Number(value) : value;
        }
      }
      const come = () => setTimeout(() => LittleMonster.start(options), 1500);
      if (document.readyState === "complete") {
        come();
      } else {
        addEventListener("load", come, { once: true });
      }
    }
  }
})();
