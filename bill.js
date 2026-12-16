// მეგობრებს შორის რესტორნის ანგარიშის გაყოფა
const billText = "87";
const friends = 4;
const wallet = 25;
// ტექსტად მოსული ანგარიშის რიცხვად გადაქცევა
const bill = Number(billText);
// ნაშთის და თითოეული მეგობრის მთელი წილის გამოთვლა
const leftOver = bill % friends;
const eachShare = (bill - leftOver) / friends;
// მეგობრების რაოდენობის შემოწმება ლუწი თუ კენტი
const isFriendsEven = friends % 2 === 0;
const isFriendsOdd = friends % 2 !== 0;
// შემოწმება რომელიც ორ პირობას &&-ით  აერთიანებს
const canPay = wallet >= eachShare && bill > 0;
console.log(bill);
console.log(leftOver);
console.log(eachShare);
console.log(isFriendsEven);
console.log(isFriendsOdd);
console.log(canPay);
console.log(Number("ten"));
// Number("ten") შევამოწმე და აჩვენებს NaN რადგან JavaScripts-ს არ შეუძლია ტექსტის რიცხვად გადაქცევა ხოლ "ten" ტექსტია