# Toast Notification

Message that pops up when clicking a specific button. It goes away automaically after 4 seconds. 
It has 4 different types: default, error, warning, success.

## How to use

Copy the CSS needed.

Add eventListener to what you need the toastmessage for calling the showToast(message, type)function or call the function in the console
and write your own message with ' ' and replace type with either 'error', 'warning' or 'success'. If you leave the type blank it will show the default style.

Example:
showToast('There was an error adding your item', 'error')
showToast('Item added!', 'success')
showToast('The default styling')

## Design decisions

Easy black and white design. The message box and demo button has matching design.

The backgound color change for the different type of messages.

The timeout is set to 4 seconds to have time to cross out the toastmessage yourself.

## Known limitations

There is no WCAG
