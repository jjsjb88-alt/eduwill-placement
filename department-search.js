// Match the literal name as well as the counseling abbreviation for food and nutrition.
export function departmentMatcher(query){
  const normalize=value=>String(value??'').normalize('NFKC').replace(/\s/g,'').toLowerCase();
  const term=normalize(query), foodNutrition=/^식영(?:과|학과)?$/.test(term);
  return value=>{
    const name=normalize(value);
    return name.includes(term)||(foodNutrition&&name.includes('식품영양'));
  };
}
