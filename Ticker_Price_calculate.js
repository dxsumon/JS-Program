const input = require("prompt-sync")();
const busTicket = {
  adult: 1200,
  female: 700,
  child: 300,
};

const trainTicket = {
  adult: 800,
  female: 400,
  child: 200,
};
// Function that calculate the ticket price based on ticker Number;
function totalTicketPrice(totalTicketNumber, characterInput, vehicles) {
  if (vehicles == "bus") {
    if (characterInput == "adult") {
      console.log("");
      console.log(`Bus 1 ticket price is ${
        busTicket.adult
      }$ you'r total ticket price is : ${busTicket.adult * totalTicketNumber}$
No discount!`);
    } else if (characterInput == "female") {
      console.log("");
      console.log(`Bus 1 ticket price is ${
        busTicket.female
      }$ you'r total ticket price is : ${busTicket.female * totalTicketNumber}$
Discount for female!`);
    } else if (characterInput == "child") {
      console.log("");
      console.log(`Bus 1 ticket price is ${
        busTicket.child
      }$ you'r total ticket price is : ${busTicket.child * totalTicketNumber}$
Discount for child!`);
    }
  }
  // Train Ticket price count
  else if (vehicles == "train") {
    if (characterInput == "adult") {
      console.log("");
      console.log(`Train 1 ticket price is ${
        trainTicket.adult
      }$ you'r total ticket price is : ${trainTicket.adult * totalTicketNumber}$
No discount!`);
    } else if (characterInput == "female") {
      console.log("");
      console.log(`Train 1 ticket price is ${
        trainTicket.female
      }$ you'r total ticket price is : ${
        trainTicket.female * totalTicketNumber
      }$
Discount for female!`);
    } else if (characterInput == "child") {
      console.log("");
      console.log(`Train 1 ticket price is ${
        trainTicket.child
      }$ you'r total ticket price is : ${trainTicket.child * totalTicketNumber}$
Discount for child!`);
    }
  }
}

// Program Start from here!!!1
while (true) {
  console.log(`
*******Welcome To Online Ticket Shop!!*******
1. Bus
2. Train
3. Exit
`);
  const userInput = input("Enter a number to buy a ticket: ");
  if (userInput == 3) {
    console.log("Exiting.....\n");
    break;
  } else if (userInput == 1) {
    console.log("Bus Ticket!");

    let characterInput = input("Are you Adult, Female or Child: ").trim();
    let totalTicket = input("How much ticket you want to buy?: ");

    if (
      characterInput == "adult" ||
      characterInput == "child" ||
      characterInput == "female"
    ) {
      let totalTicketInt = parseInt(totalTicket);
      if (isNaN(totalTicketInt) || totalTicketInt <= 0) {
        console.log("Please enter a valid number of tickets!");
        continue;
      }
      totalTicketPrice(totalTicketInt, characterInput, "bus");
    } else {
      console.log("Adult, Female or Child spelling mistake!!\nType again.");
    }
  } else if (userInput == 2) {
    console.log("Train Ticket");

    let characterInput = input("Are you Adult, Female or Child: ").trim();
    let totalTicket = input("How much ticket you want to buy?: ");

    if (
      characterInput == "adult" ||
      characterInput == "child" ||
      characterInput == "female"
    ) {
      let totalTicketInt = parseInt(totalTicket);
      if (isNaN(totalTicketInt) || totalTicketInt <= 0) {
        console.log("Please enter a valid number of tickets!");
        continue;
      }
      totalTicketPrice(totalTicketInt, characterInput, "train");
    } else {
      console.log("Adult, Female or Child spelling mistake!!\nType again.");
    }
  } else {
    console.log("Enter a wrong number! Please Enter 1-3: \n");
  }
}
