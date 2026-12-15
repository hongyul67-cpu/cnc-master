/* 교사 원고의 단원과 코드로 고정 주소를 만든다. 작업용 프로그램은 모두 모의 화면 전용이다. */
(function(){
 const names=["공작물 원점 표시도", "좌표 기준 비교표", "꼭짓점 좌표표", "두 좌표 표현 비교도", "원점과 좌표표", "구간별 이동표", "첫 구간 예측도", "직선·원호 구간도", "경로별 형상 메모", "시작점별 궤적 대조표", "경로 스케치와 코드 설명", "모의 검사 위치도", "요구 치수 대조표", "오차 구간 메모", "수정 전후 비교표", "짝 재검사 기록", "모의 검사표와 수정안"], deck=window.LESSON;
 const files=['work-coord','path-trace','dimension-check'];
 const exams=[
  [17,'선반 도감에서 G01을 찾았습니다. 이 기능으로 분류할 것은 무엇인가요?',['직선 보간','원호 보간','프로그램 종료','공작물 원점 선택'],0,'선반 G01은 직선 보간이다.'],
  [57,'머시닝센터에서 G90으로 X0을 읽습니다. 어떤 기준을 쓸까요?',['직전 점에서 0만큼','현재 좌표계의 X 원점','항상 기계 원점','Y축의 끝점'],1,'G90은 절대 지령이다. X0은 선택한 좌표계에서 X가 0인 위치다.'],
  [113,'프로그램에서 M코드에 해당하는 기능을 고르세요.',['좌표계 선택','직선 보간','주축 정지','원호 보간'],2,'주축 정지는 보조 기능인 M05로 표시한다.']
 ];
 exams.forEach(([i,ansq,anso,ansa,anse])=>Object.assign(deck[i],{ansq,anso,ansa,anse}));
 const ids=new Set();
 deck.forEach((s,i)=>{
   const group=i<6?'intro':i<15?'compare':i<57?'lathe':i<113?'mill':'common';
   const code=s.t.match(/^[GM]\d+(?:\.\d+)?$/);
   let id='cnc-'+group+'-'+(code?s.t.toLowerCase().replace('.','-'):i<6?i+1:'start');
   if(ids.has(id))id+='-'+(i+1);
   ids.add(id);s.materialId=id;
   const w=({G54:2,G90:3,G91:4,G01:6,G02:8,G03:8,G00:9,G40:15,G41:15,G42:15,G55:5,G56:5,G57:5,G58:5,G59:5})[s.t]||([6,7,9,9,15,1,11][i]||11);
   const g=w<=5?0:w<=11?1:2;
   const pad=n=>String(n).padStart(2,'0');
   s.materials=[
    {label:'응용 · 머시닝센터 모의 사례 · '+names[w-1],url:'handout/w'+pad(w)+'.html'},
    {label:'응용 · '+w+'주 PC 짝 실습',url:'handout/class-w'+pad(w)+'.html#practice'},
    {label:'응용 · '+['좌표','모의 경로','치수 검사'][g]+' 보충지',url:'handout/m'+(g+1)+'-plus.html'},
    {label:'응용 · 그림으로 보는 모듈 설명',url:files[g]+'.html?w='+w+'#slides'},
    {label:'응용 · 학생 파일 과제',url:files[g]+'.html?w='+w+'#assignment'}
   ];
   // 해당 개념을 다루는 다른 편성 예시도 장에서 곧바로 고를 수 있게 한다.
   const alsoBySlide={1:[1,6,7,11],2:[8,11],5:[12,13,14,15,16,17],6:[1,2],11:[3,4,5],58:[1,2,3,4,5],60:[6,7,8,10,11],83:[1,2,5,12,16],105:[3,4,5,10,12,13],106:[3,4,10,14],114:[11,17]};
   for(const v of alsoBySlide[i+1]||[]){
     if(v===w)continue;
     const mod=v<=5?0:v<=11?1:2;
     s.materials.push({label:'응용 · '+v+'주 '+names[v-1],url:'handout/w'+pad(v)+'.html'},
      {label:'응용 · '+v+'주 '+names[v-1]+' 짝 실습',url:'handout/class-w'+pad(v)+'.html#practice'},
      {label:'응용 · '+v+'주 모듈 설명',url:files[mod]+'.html?w='+v+'#slides'});
   }
   s.materials.push({label:'응용 · 기존 모듈 학습지',url:files[g]+'.html?w='+w+'#worksheet'});
   if(g>0)s.materials.push({label:g===1?'응용 · 한 블록씩 실행하는 모의 화면':'응용 · 모의 측정 화면',url:files[g]+'.html?w='+w+'#simulator'});
   if(g===1)for(const item of [['가','ga'],['나','na']])s.materials.push({label:'응용 · 모의 경로 '+item[0]+' 원본 (.nc, 기계 실행 금지)',url:'files/path-'+item[1]+'.nc'});
   if(g===2)s.materials.push({label:'응용 · 모의 검사 원본 (.nc, 기계 실행 금지)',url:'files/plate-original.nc'});
 });
 const q=new URLSearchParams(location.search);
 if(q.has('bp-slide')||q.has('bp-sheet'))openBoard();
})();