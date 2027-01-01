(function(root){
  const codes=['COMBOFAMILY599','COMBOCOUPLE289'];
  const copy={
    ko:{nav:'스페셜 콤보',kicker:'DABANG SPECIAL',title:'다방 스페셜 콤보',description:'둘이서 즐기는 커플 콤보 · 넷이서 나누는 패밀리 콤보',tag:'매장 전용',saving:'할인',action:'세트 담기'},
    vi:{nav:'Combo ưu đãi',kicker:'DABANG SPECIAL',title:'Combo ưu đãi đặc biệt',description:'Combo cặp đôi cho 2 người · Combo gia đình cho 4 người',tag:'Dùng tại quán',saving:'Giảm',action:'Chọn combo'},
    zh:{nav:'超值套餐',kicker:'DABANG SPECIAL',title:'多邦超值套餐',description:'双人套餐 · 四人家庭套餐',tag:'仅限堂食',saving:'优惠',action:'选择套餐'},
    en:{nav:'Special combos',kicker:'DABANG SPECIAL',title:'Dabang Special Combos',description:'Couple Combo for two · Family Combo for four',tag:'Dine in only',saving:'Save',action:'Choose combo'}
  };
  function activeAt(now=new Date()){return now>=new Date('2026-11-26T00:00:00+07:00')}
  root.DABANG_YEAR_END={codes,copy,activeAt};
})(typeof window==='undefined'?globalThis:window);
