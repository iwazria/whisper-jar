let currentNotes=[];
let currentNote=0;

function openJar(type, jar){
    console.log(type);
    const clickedJar= event.currentTarget;
    clickedJar.classList.add("open");
    setTimeout(()=>{
        clickedJar.classList.remove("open");
    }, 900);
    const music = document.getElementById("backgroundMusic");
    music.play();

    const popup=document.getElementById("popup");
    const title=document.getElementById("popupTitle");
    const message= document.getElementById("popupMessage");

    const notes={
        lonely:{
           title:"Lonely", notes: [
           `i know you miss me you nonchalant, dumbfuck, xy chromosome.
           okay okay i was joking i'll start from here,
           Hi, you.

           So... you miss me, huh? I had a feeling you would.

           I wish I could be there to steal your attention, laugh at your terrible jokes,
           or just sit with you doing absolutely nothing. Since I can't, you'll have to settle for this letter.

           I hope you know that you're one of my favorite parts of every day. Even when we're apart, you're somehow still on my mind more often than you'd probably believe.

           Now stop looking so sad. I'm not going anywhere, okay? Come find me when you can, and until then, imagine I'm giving you the biggest hug and probably teasing you for being so dramatic.

           I miss you too, as i always do.`
        ]
        },


       hug:{
        title:"Need a Hug", notes: [
        `Hey, sweetheart.

        If you opened this, I'm guessing today feels a little heavy.

        First things first—come here. Yes, I'm aware this is paper, but just pretend for a second that I'm wrapping my arms around you.

        You don't have to have everything figured out today. You don't have to smile if you don't feel like it. Just breathe, take things one step at a time, and remember that you're never carrying everything alone. You've got me.

        And if I were actually there, I'd probably make you laugh by saying something stupid just to see that little smile I like so much.

        You'll be okay. And until you believe that again, I'll believe it enough for both of us.`
       ]
        },

       sleep:{
        title:"Can't Sleep", notes: [
        `It's late, isn't it?

        Your brain is probably doing that annoying thing where it refuses to be quiet.

        So here's your official reminder from me: not every thought deserves your attention.`,
        `The world can wait until tomorrow.

        I hope you can get some rest soon because I want my favorite sleepyhead to wake up feeling a little lighter. Close your eyes, get comfy, and imagine me telling you to stop overthinking every five seconds.

        Goodnight, pretty. I'll be here tomorrow too.`
        ]
        },

        roughday:{
            title:"Rough day", notes: [
            `Hey, love.

            Well... today's been a bit rude to you, hasn't it?

            My baby, come here it's okay. I know you don't always say when things are bothering you, and sometimes you try to carry everything by yourself. You don't have to.

            I wish I could kidnap you for a little while, make you your favorite drink, put on something comforting, and convince you that the world can survive without you for an hour.`,

            `Whatever happened today doesn't get to decide how amazing you are. One bad day doesn't undo all the good in you.

            So be gentle with yourself, okay? And if you're still feeling awful after reading this... just come find me. I'll gladly listen, distract you, or make fun of you until you accidentally laugh.

            You're stuck with me, remember`
            ]
        },

        smile:{
            title:"Smile", notes: [ 
            `Hi, beautiful.

            I'm assuming you're here because someone forgot to make you smile today.

            Rude.

            So here's a reminder

            You're incredibly easy to adore.

            You have the cutest little habits that you probably don't even notice.

            You somehow manage to make ordinary days feel better just by existing.`,

            `And... you're also a massive dork.

            I hope that made you roll your eyes a little.

            Now here's your mission: smile. Even if it's tiny. Even if it's just because I'm being annoying.

            There it is.

            Knew I could do it.`
        ]
        },

        because:{
            title:"Just Because", notes:[
            `Hey, you.
              
            No special occasion.

            Nothing happened.

            You didn't do anything extraordinary today.

            I just wanted to remind you that you're loved.

            Sometimes I catch myself smiling because something reminds me of you, and honestly, it's become such a normal part of my day that I don't even question it anymore. A song, a color, a random joke, something I know you'd laugh at... somehow everything finds its way back to you.

            I don't think you realize how much comfort you bring me.
            Just knowing you're out there makes the world feel a little softer. It's funny, really. Before you, I never thought someone could become such a peaceful part of my life without even trying.

            I hope you know that you don't have to earn my love by being perfect.

            You don't have to be cheerful all the time.

            You don't have to say the right things.

            You don't have to have everything figured out.

            You just have to be you.

            That's the person I fell for.

            I love the version of you that's laughing so hard you can't finish a sentence.

            I love the version of you that's sleepy and barely making sense.

            I love the version of you that's quiet.

            I love the version of you that overthinks everything.

            I even love the slightly dramatic version of you... although I'll never admit that when you're trying to win an argument.

            I hope life is gentle with you.

            I hope people treat you with the kindness you deserve.

            I hope you eat well, sleep enough, and remember to take care of yourself—even when I'm not there to remind you.

            And if today has been wonderful, then I'm so happy for you.

            If today has been difficult, then I'm even happier you're reading this.

            Because no matter what kind of day you're having, I wanted there to be one moment where you could stop and think,

            Someone loves me this much.

            That someone is me.

            Always.

           Now close this letter before I get embarrassed. I already sound way too in love...

           ...which is unfortunate, because I absolutely am.`,
           `Hey, love.

           There isn't actually a reason for this letter.

           I just felt like writing to you.
 
           I think sometimes we get so caught up in everything happening around us that we forget to stop and appreciate the people who make our lives a little better. And you are very, very high on that list for me.

           Actually, you're probably at the top.

           Don't let that get to your head.

           I don't know exactly when you became such an important part of my life. It feels like it happened so naturally that I didn't even notice it happening. One day you were just someone I knew, and then suddenly you're someone I want to tell everything to.

           Something funny happens? I want to tell you.

           I see something you'd like? I think of you.

           Something reminds me of an inside joke? I immediately want to bother you with it.

           I hear a song that feels like you? Congratulations, you're stuck in my head again.

           And sometimes there isn't even a reason.

           I'll just randomly think about you and smile.

           Which is honestly very embarrassing for me, but I'll survive.

           I love the little things about you.

           The things you probably don't even think twice about.

           The way you talk about things you're interested in. The little expressions you make. The random things you say that stay in my head for hours. The way you can make me laugh without even trying.

           I love the version of you that you show everyone, but I also love getting to know the little pieces of you that not everyone gets to see.

           Your quiet moments.

           Your silly moments.

           Your tired moments.

           Your ridiculously happy moments.

           Even your "I'm going to pretend I don't care" moments.

           You're allowed to be all of those versions of yourself with me.

           You don't have to perform.

           You don't have to be interesting every second.

           You don't have to make me laugh.

           You don't have to be perfect.

           You can literally just exist, and I'll still be happy you're there.

           And I hope you know how special that is to me.

           Because I don't just love the exciting moments with you.

           I love the ordinary ones too.

           The random conversations.

           The stupid jokes.

           The comfortable silences.

           The little "good morning" and "goodnight" moments.

           The times when we're both doing our own thing but still somehow feel connected.

           Those are the moments I think I'll remember the most.

           I think that's what I love about having you in my life.

           You make ordinary things feel like they matter.

           And maybe that's a ridiculous thing to say.

           But I mean it.

           You've become someone I look forward to.

           Someone whose happiness genuinely matters to me.

           Someone I want to see doing well.

           Someone I want to be there for when things aren't going well.

           And someone I want to annoy for absolutely no reason because apparently that's my love language now.

           So yeah.

           I don't have some huge reason for writing this.

           I just wanted you to have something you could open whenever you wanted and be reminded that there is someone out here who thinks you're pretty damn wonderful.

           Someone who is grateful for every little moment with you.

           Someone who loves you on the exciting days and the completely boring ones.

           Someone who would choose to know you all over again.

           And if I had to choose one thing I hope you take from this letter, it's this:

           I'm really, really glad you're in my life.

           That's all.

           Okay, I'm done being sentimental.

           Come here.

           I miss you.`,

           `Hey, pretty.

I want you to keep this letter somewhere safe.

Not because it's particularly important.

Actually, it's probably just a bunch of me rambling.

But I want you to have it for one of those random days when you need a reminder of how much you mean to me.

Because I don't think you'll ever fully understand it.

I could tell you a hundred times.

I could write you a hundred letters.

I could spend hours trying to explain it.

And somehow I'd still feel like I hadn't said enough.

You have this strange way of making yourself important to me without even trying.

You don't have to do anything special.

You don't have to impress me.

You don't have to constantly make me happy.

You're just you.

And somehow, that's one of my favorite things in the world.

I love knowing you.

I love learning little things about you.

I love discovering the things that make you laugh, the things that annoy you, the things you get excited about, the things you care about more than you let people know.

I love when you tell me random little things about your day.

Even the completely unimportant things.

Especially those.

Because when you tell me about something that happened to you, you're letting me into your little world for a moment.

And I really like being there.

I like being someone you can come to.

Someone you can tell things to.

Someone you can be weird around.

Someone you can complain to.

Someone you can be completely yourself with.

I hope you know that you never have to worry about being "too much" with me.

Too emotional.

Too quiet.

Too silly.

Too annoying.

Too clingy.

Too anything.

You're you.

And I love you as you are.

Not some perfect version of you that exists only on your best days.

I love the real you.

The sleepy you.

The grumpy you.

The chaotic you.

The overthinking you.

The happy you.

The quiet you.

The you who has absolutely no idea what she's doing sometimes.

All of it.

And I hope that when you have one of those days where you don't feel particularly lovable, you remember that my feelings don't disappear just because you're having a bad day.

You don't become less deserving of love because you're struggling.

You don't have to earn your place in my life every morning.

You're already there.

You already matter.

You already have a piece of my heart that, unfortunately for me, you're probably never giving back.

So I hope you keep this letter.

And whenever you're having a weird day, or you're doubting yourself, or you simply want to know if someone is thinking about you, open it.

Because somewhere, probably at the most random possible moment, I'm thinking about you.

Maybe I'm laughing at something you said.

Maybe I'm wishing I could tell you something.

Maybe I'm looking at something and thinking you'd like it.

Maybe I'm just sitting there doing absolutely nothing and suddenly thinking, "I love her."

And that's probably the simplest way I can explain all of this.

I just love you.

Not because you did something.

Not because you owe me anything.

Not because today is special.

Just because you're you.

And somehow, loving you has become one of my favorite things.

Okay.

That's enough emotional vulnerability for one day.

If you tell anyone I wrote this, I'll deny everything.

     I love you, dumcfuck. 🤍`
            ]
        }
    };

    title.textContent=notes[type].title;
    currentNotes=notes[type].notes;
    currentNote=0;
    message.innerText=currentNotes[currentNote];
    document.getElementById("noteCounter").innerText=`Note ${currentNote+1} of ${currentNotes.length}`;
    popup.classList.remove("hidden");
}

function closeJar(){
   document.getElementById("popup").classList.add("hidden");
   const popup=document.getElementById("popup");
   const card=document.querySelector(".popup-card");
   card.style.animation="foldAway 0.4s ease forwards";
   setTimeout(()=>{
   popup.classList.add("hidden");
   card.style.animation="";
   }, 400);
}

function nextNote(){
    if(currentNote< currentNotes.length-1){
        currentNote++;

    document.getElementById("popupMessage").innerText=currentNotes[currentNote];
    document.getElementById("noteCounter").innerText=`Note ${currentNote+1} of ${currentNotes.length}`;
    }
}

function previousNote(){
    if (currentNote>0){
        currentNote--;

    document.getElementById("popupMessage").innerText=currentNotes[currentNote];
    document.getElementById("noteCounter").innerText=`Note ${currentNote+1} of ${currentNotes.length}`;
    }
}
 
const intro = document.getElementById("intro"); 
if(intro) {
    intro.addEventListener("click", function() {
        const size=document.getElementById("siteContent");
        intro.classList.add("hide-intro");
        site.style.opacity="1";
    }, 700);
}

function toggleMusic(){
    const music = document.getElementById("backgroundMusic");
    const button = document.getElementById("musicButton");

    if (music.paused) {
        music.play();
        button.textContent = "♫ Pause";
    } else {
        music.pause();
        button.textContent = "♫ Music";
    }
}