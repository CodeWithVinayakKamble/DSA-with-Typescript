const isAnagram = (s: string, t: string)=> {
  if (s.length !== t.length) return false;
  const mapS = new Map();
  const mapT = new Map();

  for (let i = 0; i < s.length; i++) {
    mapS.set(s[i], (mapS.get(s[i]) ?? 0) + 1);
    mapT.set(t[i], (mapT.get(t[i]) ?? 0) + 1);
  }

  for (const [char, count] of mapS) {
    if (mapT.get(char) !== count) return false;
  }

  return true;
};

console.log(isAnagram("racecar", "carrace"));

