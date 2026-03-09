radio.setGroup(3)
basic.showNumber(3)
basic.showIcon(IconNames.Angry)
basic.forever(function () {
    if (GHBit.Button(GHBit.enButton.B2, GHBit.enButtonState.Press)) {
        if (GHBit.Rocker(GHBit.enRocker.Right)) {
            radio.sendString("FWD_R")
        } else if (GHBit.Rocker(GHBit.enRocker.Left)) {
            radio.sendString("FWD_L")
        } else {
            radio.sendString("FWD")
        }
    } else if (GHBit.Button(GHBit.enButton.B3, GHBit.enButtonState.Press)) {
        if (GHBit.Rocker(GHBit.enRocker.Right)) {
            radio.sendString("BACK_R")
        } else if (GHBit.Rocker(GHBit.enRocker.Left)) {
            radio.sendString("BACK_L")
        } else {
            radio.sendString("BACK")
        }
    } else if (GHBit.Button(GHBit.enButton.B1, GHBit.enButtonState.Press)) {
        radio.sendString("LEFT")
    } else if (GHBit.Button(GHBit.enButton.B4, GHBit.enButtonState.Press)) {
        radio.sendString("RIGHT")
    } else {
        radio.sendString("STOP")
    }
})
