// Password generator functionality
const passwordOptions = {
  num: "1234567890",
  specialChar: "@#$&_",
  lowerCase: "abcdefghijkmnopqrstuvwxyz",
  upperCase: "ABCDEFGHJKLMNPQRSTUVWXYZ"
};

function generatePassword() {
  // Get password length
  let passwordLength = document.getElementById("passwordLength");
  let characterAmount = parseInt(passwordLength.value);

  // Clear previous alerts
  document.getElementById("liveAlertPlaceholder").innerHTML = "";

  // Validate password length
  if (isNaN(characterAmount)) {
    showError("Please enter a valid number for password length!");
    return null;
  }

  if (characterAmount < 8) {
    showError("Password length must be at least 8 characters!");
    return null;
  }

  if (characterAmount > 128) {
    showError("Password length cannot exceed 128 characters!");
    return null;
  }

  // Collect selected character types
  const selectedOptions = [];
  let passInfo = "";
  
  // Check which character types are selected (using true for all by default)
  const getInteger = true; //window.confirm("Would you like to include NUMBERS?");
  const getSpecialCharacters = true; //window.confirm("Would you like to include SPECIAL characters?");
  const getLowerCase = true; //window.confirm("Would you like to include LOWERCASE characters?");
  const getUpperCase = true; //window.confirm("Would you like to include UPPERCASE characters?");

  // Build password info and selected options
  if (getInteger) {
    passInfo += passwordOptions.num;
    selectedOptions.push(passwordOptions.num);
  }

  if (getSpecialCharacters) {
    passInfo += passwordOptions.specialChar;
    selectedOptions.push(passwordOptions.specialChar);
  }

  if (getLowerCase) {
    passInfo += passwordOptions.lowerCase;
    selectedOptions.push(passwordOptions.lowerCase);
  }

  if (getUpperCase) {
    passInfo += passwordOptions.upperCase;
    selectedOptions.push(passwordOptions.upperCase);
  }

  // Ensure at least one option is selected
  if (selectedOptions.length === 0) {
    showError("You must select at least one character type!");
    return null;
  }

  // Generate password with guaranteed character types
  let passChars = [];
  
  // Ensure we have at least one character from each selected type
  selectedOptions.forEach(option => {
    passChars.push(getRandomChar(option));
  });

  // Fill the rest with random characters from all selected types
  while (passChars.length < characterAmount) {
    passChars.push(getRandomChar(passInfo));
  }

  // Shuffle the password using Fisher-Yates algorithm
  for (let i = passChars.length - 1; i > 0; i--) {
    const swapIndex = Math.floor(Math.random() * (i + 1));
    const temp = passChars[i];
    passChars[i] = passChars[swapIndex];
    passChars[swapIndex] = temp;
  }

  // return the password character array concatenated to a string
  return passChars.join("");
};

// getRandomChar pulls from the passChars array, fromString processes the value
function getRandomChar(fromString) {
  return fromString[Math.floor(Math.random() * fromString.length)];
}

// Show error message
function showError(message) {
  const wrapper = document.createElement('div');
  wrapper.innerHTML = [
    `<div class="alert alert-danger alert-dismissible fade show" role="alert">`,
    `   <i class="fas fa-exclamation-triangle me-2"></i>${message}`,
    '   <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>',
    '</div>'
  ].join('');
  
  document.getElementById("liveAlertPlaceholder").append(wrapper);
}

// Show success message
function showSuccess(message) {
  const wrapper = document.createElement('div');
  wrapper.innerHTML = [
    `<div class="alert alert-success alert-dismissible fade show" role="alert">`,
    `   <i class="fas fa-check-circle me-2"></i>${message}`,
    '   <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>',
    '</div>'
  ].join('');
  
  document.getElementById("liveAlertPlaceholder").append(wrapper);
}

// Write password to the #password input
function writePassword() {
  // Take the password data from generatePassword(); and store it into a variable
  let password = generatePassword();
  
  // Get password textarea
  let passwordText = document.querySelector("#password");

  // Clear previous alerts
  document.getElementById("liveAlertPlaceholder").innerHTML = "";

  // Check if password was generated successfully
  if (password !== null) {
    // The data within the password variable is then stored into passwordText.value, so the stringed data can be displayed
    passwordText.value = password;
    
    showSuccess("Password generated successfully! Tap 'Add To Clipboard' to copy it.");
  }
}

// Connected to Add To Clipboard button, will copy any text within the textarea
function copyPassword() {
  // Get password textarea
  const copyPass = document.getElementById("password");
  
  // Clear previous alerts
  document.getElementById("liveAlertPlaceholder").innerHTML = "";

  // Check if there's a password to copy
  if (copyPass.value) {
    // Add the value of copyPass into clipboard
    navigator.clipboard.writeText(copyPass.value);
    
    showSuccess("Your password has been copied to clipboard!");
  } else {
    // Notify user if no password exists
    showError("No password to copy! Generate a password first.");
  }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
  // Generate button click
  document.getElementById("generate").addEventListener("click", writePassword);
  
  // Copy button click (using the new button)
  document.getElementById("liveAlertBtn").addEventListener("click", copyPassword);
  
  // Copy button in textarea (new design)
  document.getElementById("copyButton").addEventListener("click", copyPassword);
  
  // Enter key support
  document.getElementById("passwordLength").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
      writePassword();
    }
  });
  
  // Real-time validation for password length
  document.getElementById("passwordLength").addEventListener("input", function() {
    const length = parseInt(this.value);
    const alertContainer = document.getElementById("liveAlertPlaceholder");
    
    // Clear previous validation messages
    const existingValidation = alertContainer.querySelector('.alert-validation');
    if (existingValidation) {
      existingValidation.remove();
    }
    
    if (length && (length < 8 || length > 128)) {
      const wrapper = document.createElement('div');
      wrapper.className = 'alert alert-warning alert-dismissible fade show alert-validation';
      wrapper.innerHTML = [
        `<div><i class="fas fa-info-circle me-2"></i>Password length should be between 8 and 128 characters</div>`,
        '<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>'
      ].join('');
      
      alertContainer.append(wrapper);
    }
  });

  // Input validation for min/max values
  document.getElementById("passwordLength").addEventListener("change", function() {
    let value = parseInt(this.value);
    
    if (value < 8) {
      this.value = 8;
    } else if (value > 128) {
      this.value = 128;
    }
  });
  
  // DON'T auto-generate password on page load - keep it blank initially
  // writePassword(); // Removed this line to start with blank password
});
