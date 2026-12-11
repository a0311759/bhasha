
(function (global) {
  'use strict';
  global.GrammarApp = global.GrammarApp || {};

  // Format: v1,v2,v3,v4,v5,hiStem,hiInfinitive
  // Single source of truth: powers EN V1-V5 grammar, HI stem agreement, spellcheck & EN<->HI translation.
  const RAW_BILINGUAL_VERBS = `
be,was|were,been,being,is,ho,hona
do,did,done,doing,does,kar,karna
have,had,had,having,has,rakh,rakhna
go,went,gone,going,goes,ja,jana
come,came,come,coming,comes,aa,aana
eat,ate,eaten,eating,eats,kha,khana
drink,drank,drunk,drinking,drinks,pi,pina
read,read,read,reading,reads,padh,padhna
write,wrote,written,writing,writes,likh,likhna
speak,spoke,spoken,speaking,speaks,bol,bolna
say,said,said,saying,says,keh,kehna
tell,told,told,telling,tells,bata,batana
talk,talked,talked,talking,talks,baat kar,baat karna
listen,listened,listened,listening,listens,sun,sunna
hear,heard,heard,hearing,hears,sun,sunna
see,saw,seen,seeing,sees,dekh,dekhna
look,looked,looked,looking,looks,dekh,dekhna
watch,watched,watched,watching,watches,dekh,dekhna
show,showed,shown,showing,shows,dikha,dikhana
give,gave,given,giving,gives,de,dena
take,took,taken,taking,takes,le,lena
make,made,made,making,makes,bana,banana
build,built,built,building,builds,bana,banana
create,created,created,creating,creates,rach,rachna
work,worked,worked,working,works,kaam kar,kaam karna
play,played,played,playing,plays,khel,khelna
walk,walked,walked,walking,walks,chal,chalna
run,ran,run,running,runs,daud,daudna
sit,sat,sat,sitting,sits,baith,baithna
stand,stood,stood,standing,stands,khada ho,khada hona
sleep,slept,slept,sleeping,sleeps,so,sona
wake,woke,woken,waking,wakes,jag,jagna
live,lived,lived,living,lives,reh,rehna
stay,stayed,stayed,staying,stays,theher,theherna
leave,left,left,leaving,leaves,chhod,chhodna
arrive,arrived,arrived,arriving,arrives,pahunch,pahunchna
reach,reached,reached,reaching,reaches,pahunch,pahunchna
return,returned,returned,returning,returns,laut,lautna
study,studied,studied,studying,studies,padh,padhna
learn,learned,learned,learning,learns,seekh,seekhna
teach,taught,taught,teaching,teaches,sikha,sikhana
understand,understood,understood,understanding,understands,samajh,samajhna
explain,explained,explained,explaining,explains,samjha,samjhana
know,knew,known,knowing,knows,jaan,janna
think,thought,thought,thinking,thinks,soch,sochna
believe,believed,believed,believing,believes,maan,manna
remember,remembered,remembered,remembering,remembers,yaad kar,yaad karna
forget,forgot,forgotten,forgetting,forgets,bhool,bhoolna
want,wanted,wanted,wanting,wants,chah,chahna
need,needed,needed,needing,needs,chah,chahna
like,liked,liked,liking,likes,pasand kar,pasand karna
love,loved,loved,loving,loves,pyar kar,pyar karna
hate,hated,hated,hating,hates,nafrat kar,nafrat karna
hope,hoped,hoped,hoping,hopes,aasha kar,aasha karna
wish,wished,wished,wishing,wishes,ichha kar,ichha karna
try,tried,tried,trying,tries,koshish kar,koshish karna
help,helped,helped,helping,helps,madad kar,madad karna
ask,asked,asked,asking,asks,poochh,poochhna
answer,answered,answered,answering,answers,jawab de,jawab dena
reply,replied,replied,replying,replies,uttar de,uttar dena
call,called,called,calling,calls,bula,bulana
meet,met,met,meeting,meets,mil,milna
visit,visited,visited,visiting,visits,bhent kar,bhent karna
wait,waited,waited,waiting,waits,intezar kar,intezar karna
buy,bought,bought,buying,buys,khareed,khareedna
sell,sold,sold,selling,sells,bech,bechna
pay,paid,paid,paying,pays,bhugtan kar,bhugtan karna
earn,earned,earned,earning,earns,kama,kamana
spend,spent,spent,spending,spends,kharch kar,kharch karna
save,saved,saved,saving,saves,bacha,bachana
send,sent,sent,sending,sends,bhej,bhejna
receive,received,received,receiving,receives,prapt kar,prapt karna
bring,brought,brought,bringing,brings,la,lana
carry,carried,carried,carrying,carries,dho,dhona
keep,kept,kept,keeping,keeps,rakh,rakhna
put,put,put,putting,puts,rakh,rakhna
hold,held,held,holding,holds,pakad,pakadna
catch,caught,caught,catching,catches,pakad,pakadna
throw,threw,thrown,throwing,throws,phenk,phenkna
push,pushed,pushed,pushing,pushes,dhakel,dhakelna
pull,pulled,pulled,pulling,pulls,kheench,kheenchna
lift,lifted,lifted,lifting,lifts,utha,uthana
drop,dropped,dropped,dropping,drops,gira,girana
fall,fell,fallen,falling,falls,gir,girna
rise,rose,risen,rising,rises,uth,uthna
open,opened,opened,opening,opens,khol,kholna
close,closed,closed,closing,closes,band kar,band karna
start,started,started,starting,starts,shuru kar,shuru karna
begin,began,begun,beginning,begins,aarambh kar,aarambh karna
finish,finished,finished,finishing,finishes,khatm kar,khatm karna
complete,completed,completed,completing,completes,poora kar,poora karna
stop,stopped,stopped,stopping,stops,ruk,rukna
continue,continued,continued,continuing,continues,jari rakh,jari rakhna
change,changed,changed,changing,changes,badal,badalna
grow,grew,grown,growing,grows,badh,badhna
increase,increased,increased,increasing,increases,badha,badhana
decrease,decreased,decreased,decreasing,decreases,ghat,ghatna
improve,improved,improved,improving,improves,sudhar,sudharna
develop,developed,developed,developing,develops,viksit kar,viksit karna
fix,fixed,fixed,fixing,fixes,theek kar,theek karna
repair,repaired,repaired,repairing,repairs,marammat kar,marammat karna
break,broke,broken,breaking,breaks,tod,todna
cut,cut,cut,cutting,cuts,kaat,kaatna
hit,hit,hit,hitting,hits,maar,maarna
beat,beat,beaten,beating,beats,peet,peetna
kill,killed,killed,killing,kills,maar,maarna
die,died,died,dying,dies,mar,marna
cook,cooked,cooked,cooking,cooks,paka,pakana
boil,boiled,boiled,boiling,boils,ubaal,ubaalna
wash,washed,washed,washing,washes,dho,dhona
clean,cleaned,cleaned,cleaning,cleans,saf kar,saf karna
dry,dried,dried,drying,dries,sukha,sukhana
wear,wore,worn,wearing,wears,pehen,pehenna
fill,filled,filled,filling,fills,bhar,bharna
pour,poured,poured,pouring,pours,daal,daalna
mix,mixed,mixed,mixing,mixes,mila,milana
join,joined,joined,joining,joins,jod,jodna
connect,connected,connected,connecting,connects,jod,jodna
divide,divided,divided,dividing,divides,baant,baantna
share,shared,shared,sharing,shares,baant,baantna
add,added,added,adding,adds,jod,jodna
count,counted,counted,counting,counts,gin,ginna
measure,measured,measured,measuring,measures,naap,naapna
compare,compared,compared,comparing,compares,tulna kar,tulna karna
choose,chose,chosen,choosing,chooses,chun,chunna
decide,decided,decided,deciding,decides,faisla kar,faisla karna
plan,planned,planned,planning,plans,yojana bana,yojana banana
prepare,prepared,prepared,preparing,prepares,taiyar kar,taiyar karna
find,found,found,finding,finds,khoj,khojna
search,searched,searched,searching,searches,dhoondh,dhoondhna
discover,discovered,discovered,discovering,discovers,khoj kar,khoj karna
lose,lost,lost,losing,loses,haar,haarna
win,won,won,winning,wins,jeet,jeetna
fight,fought,fought,fighting,fights,lad,ladna
protect,protected,protected,protecting,protects,raksha kar,raksha karna
attack,attacked,attacked,attacking,attacks,hamla kar,hamla karna
laugh,laughed,laughed,laughing,laughs,hans,hansna
smile,smiled,smiled,smiling,smiles,muskura,muskurana
cry,cried,cried,crying,cries,ro,rona
shout,shouted,shouted,shouting,shouts,chilla,chillana
sing,sang,sung,singing,sings,ga,gana
dance,danced,danced,dancing,dances,naach,naachna
swim,swam,swum,swimming,swims,tair,tairna
fly,flew,flown,flying,flies,ud,udna
jump,jumped,jumped,jumping,jumps,kood,koodna
climb,climbed,climbed,climbing,climbs,chadh,chadhna
drive,drove,driven,driving,drives,chala,chalana
ride,rode,ridden,riding,rides,sawari kar,sawari karna
travel,traveled,traveled,traveling,travels,yatra kar,yatra karna
move,moved,moved,moving,moves,hil,hilna
turn,turned,turned,turning,turns,mud,mudna
burn,burned,burned,burning,burns,jal,jalna
freeze,froze,frozen,freezing,freezes,jam,jamna
melt,melted,melted,melting,melts,pighal,pighalna
rain,rained,rained,raining,rains,baras,barasna
shine,shone,shone,shining,shines,chamak,chamakna
feel,felt,felt,feeling,feels,mehsoos kar,mehsoos karna
touch,touched,touched,touching,touches,chhoo,chhoona
smell,smelled,smelled,smelling,smells,soongh,soonghna
taste,tasted,tasted,tasting,tastes,chakh,chakhna
breathe,breathed,breathed,breathing,breathes,saans le,saans lena
hide,hid,hidden,hiding,hides,chhip,chhipna
cover,covered,covered,covering,covers,dhak,dhakna
agree,agreed,agreed,agreeing,agrees,sehmat ho,sehmat hona
disagree,disagreed,disagreed,disagreeing,disagrees,asehmat ho,asehmat hona
accept,accepted,accepted,accepting,accepts,sveekar kar,sveekar karna
refuse,refused,refused,refusing,refuses,mana kar,mana karna
allow,allowed,allowed,allowing,allows,anumati de,anumati dena
forbid,forbade,forbidden,forbidding,forbids,mana kar,mana karna
promise,promised,promised,promising,promises,vada kar,vada karna
apologize,apologized,apologized,apologizing,apologizes,maafi maang,maafi maangna
forgive,forgave,forgiven,forgiving,forgives,kshama kar,kshama karna
invite,invited,invited,inviting,invites,amantrit kar,amantrit karna
welcome,welcomed,welcomed,welcoming,welcomes,swagat kar,swagat karna
thank,thanked,thanked,thanking,thanks,dhanyawad de,dhanyawad dena
advise,advised,advised,advising,advises,salah de,salah dena
suggest,suggested,suggested,suggesting,suggests,sujhav de,sujhav dena
warn,warned,warned,warning,warns,chetavni de,chetavni dena
remind,reminded,reminded,reminding,reminds,yaad dila,yaad dilana
describe,described,described,describing,describes,varnan kar,varnan karna
discuss,discussed,discussed,discussing,discusses,charcha kar,charcha karna
argue,argued,argued,arguing,argues,bahas kar,bahas karna
complain,complained,complained,complaining,complains,shikayat kar,shikayat karna
praise,praised,praised,praising,praises,prashansa kar,prashansa karna
blame,blamed,blamed,blaming,blames,dosh de,dosh dena
punish,punished,punished,punishing,punishes,saza de,saza dena
order,ordered,ordered,ordering,orders,aadesh de,aadesh dena
obey,obeyed,obeyed,obeying,obeys,palan kar,palan karna
follow,followed,followed,following,follows,anusaran kar,anusaran karna
lead,led,led,leading,leads,netritva kar,netritva karna
guide,guided,guided,guiding,guides,margdarshan kar,margdarshan karna
manage,managed,managed,managing,manages,prabandh kar,prabandh karna
control,controlled,controlled,controlling,controls,niyantrit kar,niyantrit karna
organize,organized,organized,organizing,organizes,vyavasthit kar,vyavasthit karna
use,used,used,using,uses,istemal kar,istemal karna
apply,applied,applied,applying,applies,lagoo kar,lagoo karna
check,checked,checked,checking,checks,jaanch,jaanchna
test,tested,tested,testing,tests,parakh,parakhna
prove,proved,proved,proving,proves,sabit kar,sabit karna
solve,solved,solved,solving,solves,hal kar,hal karna
draw,drew,drawn,drawing,draws,chitra bana,chitra banana
paint,painted,painted,painting,paints,rang kar,rang karna
print,printed,printed,printing,prints,chhaap,chhaapna
copy,copied,copied,copying,copies,nakal kar,nakal karna
remove,removed,removed,removing,removes,hata,hatana
replace,replaced,replaced,replacing,replaces,badal,badalna
collect,collected,collected,collecting,collects,ikattha kar,ikattha karna
deliver,delivered,delivered,delivering,delivers,pahuncha,pahunchana
pack,packed,packed,packing,packs,baandh,baandhna
tie,tied,tied,tying,ties,baandh,baandhna
fold,folded,folded,folding,folds,mod,modna
steal,stole,stolen,stealing,steals,chori kar,chori karna
escape,escaped,escaped,escaping,escapes,bhaag,bhaagna
survive,survived,survived,surviving,survives,jeevit reh,jeevit rehna
succeed,succeeded,succeeded,succeeding,succeeds,safal ho,safal hona
fail,failed,failed,failing,fails,asafal ho,asafal hona
achieve,achieved,achieved,achieving,achieves,hasil kar,hasil karna
overcome,overcame,overcome,overcoming,overcomes,paar pa,paar pana
celebrate,celebrated,celebrated,celebrating,celebrates,mana,manana
marry,married,married,marrying,marries,vivah kar,vivah karna
pray,prayed,prayed,praying,prays,prarthna kar,prarthna karna
respect,respected,respected,respecting,respects,samman kar,samman karna
trust,trusted,trusted,trusting,trusts,vishwas kar,vishwas karna
doubt,doubted,doubted,doubting,doubts,shak kar,shak karna
fear,feared,feared,fearing,fears,dar,darna
worry,worried,worried,worrying,worries,chinta kar,chinta karna
relax,relaxed,relaxed,relaxing,relaxes,aaram kar,aaram karna
rest,rested,rested,resting,rests,vishram kar,vishram karna
enjoy,enjoyed,enjoyed,enjoying,enjoys,aanand le,aanand lena
prefer,preferred,preferred,preferring,prefers,prathmikta de,prathmikta dena
choose,chose,chosen,choosing,chooses,chun,chunna
expect,expected,expected,expecting,expects,ummeed kar,ummeed karna
imagine,imagined,imagined,imagining,imagines,kalpana kar,kalpana karna
realize,realized,realized,realizing,realizes,ehsaas kar,ehsaas karna
recognize,recognized,recognized,recognizing,recognizes,pehchan,pehchanna
notice,noticed,noticed,noticing,notices,dhyan de,dhyan dena
observe,observed,observed,observing,observes,dekh,dekhna
appear,appeared,appeared,appearing,appears,prakat ho,prakat hona
seem,seemed,seemed,seeming,seems,lag,lagna
become,became,become,becoming,becomes,ban,banna
happen,happened,happened,happening,happens,ghat,ghatna
exist,existed,existed,existing,exists,astitva rakh,astitva rakhna
belong,belonged,belonged,belonging,belongs,sambandh rakh,sambandh rakhna
depend,depended,depended,depending,depends,nirbhar reh,nirbhar rehna
contain,contained,contained,containing,contains,shamil rakh,shamil rakhna
include,included,included,including,includes,shamil kar,shamil karna
prevent,prevented,prevented,preventing,prevents,rok,rokna
avoid,avoided,avoided,avoiding,avoids,bach,bachna
support,supported,supported,supporting,supports,samarthan kar,samarthan karna
oppose,opposed,opposed,opposing,opposes,virodh kar,virodh karna
produce,produced,produced,producing,produces,utpann kar,utpann karna
provide,provided,provided,providing,provides,pradan kar,pradan karna
offer,offered,offered,offering,offers,prastav de,prastav dena
borrow,borrowed,borrowed,borrowing,borrows,udhar le,udhar lena
lend,lent,lent,lending,lends,udhar de,udhar dena
invest,invested,invested,investing,invests,nivesh kar,nivesh karna
translate,translated,translated,translating,translates,anuvad kar,anuvad karna
publish,published,published,publishing,publishes,prakashit kar,prakashit karna
record,recorded,recorded,recording,records,darj kar,darj karna
report,reported,reported,reporting,reports,suchna de,suchna dena
inform,informed,informed,informing,informs,soochit kar,soochit karna
announce,announced,announced,announcing,announces,ghoshna kar,ghoshna karna
separate,separated,separated,separating,separates,alag kar,alag karna
`;

  global.GrammarApp.RAW_BILINGUAL_VERBS = RAW_BILINGUAL_VERBS;
})(window);
