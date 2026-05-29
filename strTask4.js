const txt = "The boX was miXed with extra xylophone parts near the X-ray machine.";

let replacedText = txt.replace(/x/g, 'y');

replacedText = replacedText.replace(/X/g, 'Y');

console.log(replacedText);

// Result : The boY was miYed with eytra yylophone parts near the Y-ray machine.
// Regular Expression Note:
/**
 * g = replace all match
 */




