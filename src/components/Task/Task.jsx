
export default function Task() {
    const arr1 = [4, 5, 6, 7];
    const arr2 = [2, 7, 8, 9];

    const result = [...arr1, ...arr2];

    const shiftValue = result[0];
    const unshiftResult = [9, ...result];

    const arr4 = ["london", "lahore", "UAE"];
    const arr5 = ["rimsha", "abdullah", "jaweria"];
    const arr7 = [[4, 5], [6, 2], [8, 9]];
    const arr8 = ["apple", "mango", "orange"];
    const arr10 = ["123", "573"];

    const spliceArr = [...arr8];
    spliceArr.splice(1, 2, "kiwi");

    const fruits = ["apple", "banana", "orange", "lemon"];

    let dell = [123, 456, 265];
    dell.push("000");

    const arr11 = ["phone", "laptop"];
    const arr12 = ["car", "bike"];
    const arr13 = [...arr11, ...arr12];

    let text = "bcycbwqshdiSJXQ9D7GGGIMZXSW";
    let name = "my name is jawairia";
    let code = "this is code";

    let text1 = "my name is jawairia ";
    let text2 = "my name is sana";
    let tex3 = text1.concat(" ", text2);

    let fruit = "apple,mango,banana";
    let str = "           my name          jawairia      ";
    let num = "5";
    let art = "my name is jawairia";
    let dellnew = "apple,android";

    return (
        <div>
            <h1>Arrays Method</h1>

            <p>Concatenated Array: {result.toString()}</p>
            <p>Length of Array: {result.length}</p>
            <p>At of array: {result.at(2)}</p>

            <p>Shift value: {shiftValue}</p>
            <p>Unshift value: {unshiftResult.toString()}</p>

            <p>Array is Array: {Array.isArray(arr2).toString()}</p>

            <p>Array4 + Array5: {arr4.concat(arr5).toString()}</p>

            <p>Flat array: {arr7.flat().toString()}</p>

            <p>Splice kiwi add: {spliceArr.toString()}</p>

            <p>Slice: {fruits.slice(0, 2).toString()}</p>

            <p>pop: {arr10.pop()}</p>

            <p>push: {dell.join()}</p>

            <p>spread operator: {arr13.toString()}</p>

            <ul>
                {arr1.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>

            <h2>String Methods</h2>

            <p>Length of string: {text.length}</p>
            <p>CharAt: {name.charAt(3)}</p>
            <p>At: {code.at(2)}</p>
            <p>Concat result: {tex3}</p>
            <p>Slice of string: {fruit.slice(7, 13)}</p>
            <p>Trim string: {str.trim()}</p>
            <p>Pad string: {num.padStart(4, 2)}</p>
            <p>Repeat: {art.repeat(2)}</p>
            <p>Replace: {dellnew.replace()}</p>

        </div>
    );
}