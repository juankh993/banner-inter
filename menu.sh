#!/bin/bash

# RUNNING THIS SCRIPT - v1.2
# first change permissions - $ chmod 777 menu.sh
# now call the shell script - $ ./menu.sh

menu_option_one() {
    echo "you chose $opt"
    git clone --depth=1 --branch=master https://bitbucket.ipgaxis.com/scm/intrl/craft_standard_banner.git temp_repo;
    mv ./temp_repo/Standard/300x250 ./Standard;
    rm -rf ./temp_repo;
    break
}

menu_option_two() {
    echo "you chose $opt"
    git clone --depth=1 -b test-tag https://bitbucket.ipgaxis.com/scm/vrzn/verizon_standard_boilerplate.git temp_repo;
    mv ./temp_repo/Standard/300x250 ./Standard;
    rm -rf ./temp_repo;
    break
}

menu_option_three() {
  echo "Currently unavailble"
}

menu_option_four() {
  echo "Currently unavailble"
}

menu_option_five() {
  echo "Currently unavailble"
}

press_enter() {
  echo ""
  echo "Press Enter to continue "
  read
  clear
}

incorrect_selection() {
  echo "Incorrect selection! Try again."
}

until [ "$selection" = "0" ]; do
    clear
    echo ""
    echo "---------------------------------------"
    echo "  What type of banner would you like?  "
    echo "---------------------------------------"
    echo ""
    echo " 1  -  Craft Standard 300x250"
    echo " 2  -  Verizon Standard 300x250"
    echo " 3  -  Flash Talking"
    echo " 4  -  Flash Talking Expandable"
    echo " 5  -  DoubleClick Studio Rich 300x250"
    echo " 0  -  Exit"
    echo ""
    echo "Enter selection: "
    read selection
    echo ""
  case $selection in
    1 ) clear ; menu_option_one ;;
    2 ) clear ; menu_option_two ;;
    3 ) clear ; menu_option_three ; press_enter ;;
    4 ) clear ; menu_option_four ; press_enter ;;
    5 ) clear ; menu_option_five ; press_enter ;;
    0 ) clear ; exit ;;
    * ) clear ; incorrect_selection ; press_enter ;;
  esac
done