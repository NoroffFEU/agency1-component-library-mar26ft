# Toast Notification

Message that pops up when clicking a specific button. It goes away automaically after 4 seconds. 
It has 4 different types: default, error, warning, success.

## How to use

Add the <button> and the toast container <div> to the HTML and copy the CSS. 

Edit the message text in line 29 in script.js to your own meassage 
AND
Change the type from 'default' to either 'error', 'warning' or 'success' to get color coded boxes.

You can also test the function itself and call showToast(message, type) in console or script.js and write your own message with ' ' and replace type with either 'error', 'warning' or 'success'. If you leave the type blank it will show the default style.
Example:
showToast('There was an error adding your item', 'error')
showToast('Item added!', 'success')
showToast('The default styling')

## Design decisions

Easy black and white design. The message box and demo button has matching design.

The backgound color change for the different type of messages.

The timeout is set to 4 seconds to have time to cross out the toastmessage yourself.

## Known limitations



Slide or fade in/out animation
Stack multiple toasts if more than one is triggered
Include a close button
