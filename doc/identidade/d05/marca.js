/* Direção 05 · Curva de Nível. Registro da marca: lido pela página da direção, pela página inicial e pela comparação.
   Regras: só chama Identidade.registrar (nada de mexer no DOM aqui); todo id interno de SVG começa com "d05-";
   cores em #rrggbb; nada de imagem externa, foto ou fonte de fora.
   As curvas de nível são calculadas uma vez (soma de senos sobre uma elipse, suavizada) e guardadas aqui como caminhos. */
(function () {
  var CURVAS = {"icone": ["M1267 960C1273 980 1275 1000 1273 1020C1270 1040 1263 1060 1251 1079C1239 1098 1222 1117 1202 1133C1182 1150 1157 1165 1132 1179C1107 1193 1078 1205 1050 1216C1022 1228 992 1237 964 1247C935 1256 906 1265 878 1273C849 1282 821 1290 792 1297C763 1305 734 1313 704 1319C673 1325 642 1331 610 1335C578 1339 545 1341 512 1342C479 1342 446 1341 413 1338C381 1335 348 1330 318 1324C287 1318 257 1310 229 1301C200 1293 173 1283 147 1273C120 1262 95 1251 71 1240C46 1229 23 1217 1 1204C-22 1191-43 1177-62 1163C-81 1149-99 1133-114 1117C-129 1101-142 1084-152 1067C-161 1050-168 1032-173 1014C-178 996-180 978-180 960C-181 942-180 924-178 905C-175 887-172 869-167 850C-162 832-156 813-148 794C-139 776-129 756-115 738C-102 720-86 701-65 685C-45 668-21 652 6 639C33 626 65 614 98 605C130 596 166 590 202 586C237 582 274 581 310 581C345 581 381 584 414 587C448 589 481 594 512 598C543 602 573 607 603 611C633 616 662 621 690 626C719 631 748 636 776 642C804 649 832 655 859 663C886 671 913 680 938 689C964 699 988 710 1012 722C1035 733 1058 746 1079 760C1100 773 1121 787 1140 802C1159 817 1178 833 1194 850C1211 867 1226 884 1238 903C1251 921 1261 940 1267 960Z", "M1181 919C1186 937 1187 955 1183 973C1179 990 1170 1008 1158 1024C1146 1040 1128 1056 1110 1070C1091 1084 1069 1097 1047 1108C1024 1120 1000 1131 976 1141C952 1150 928 1159 903 1168C879 1176 855 1184 830 1192C805 1199 780 1206 755 1212C729 1218 703 1224 677 1228C650 1232 622 1235 595 1237C568 1239 540 1240 512 1239C484 1239 457 1237 430 1235C402 1232 376 1229 349 1225C322 1221 296 1216 270 1211C244 1205 218 1200 193 1193C168 1186 142 1178 118 1169C95 1160 71 1151 50 1139C30 1128 10 1116-6 1103C-23 1089-36 1075-47 1060C-58 1045-66 1029-72 1014C-78 998-81 982-83 967C-85 951-85 935-85 919C-85 904-84 888-82 872C-81 857-79 841-75 825C-71 809-67 792-60 776C-52 760-43 743-31 728C-18 712-3 697 16 683C35 670 57 657 81 646C106 636 133 627 162 620C190 612 220 607 250 604C279 600 310 598 340 597C369 596 399 596 428 597C456 598 484 599 512 601C540 603 567 606 593 610C619 613 645 617 671 622C696 627 720 633 744 640C768 647 790 654 812 662C834 670 855 679 876 689C896 698 916 707 936 717C956 727 975 738 995 749C1015 760 1035 771 1054 783C1073 796 1092 809 1109 823C1126 837 1143 853 1155 869C1167 885 1177 902 1181 919Z", "M1081 879C1084 894 1083 909 1078 924C1074 938 1065 953 1054 967C1044 980 1030 993 1015 1005C1000 1017 982 1028 964 1039C947 1049 928 1059 908 1068C889 1077 869 1085 848 1092C828 1100 806 1106 785 1112C763 1118 740 1123 718 1127C695 1131 672 1133 649 1135C626 1138 603 1138 580 1139C557 1139 535 1139 512 1139C489 1138 467 1137 445 1136C422 1135 400 1133 377 1132C354 1130 331 1128 308 1125C284 1122 260 1119 237 1114C214 1109 190 1104 169 1097C148 1089 127 1081 109 1071C92 1061 76 1050 63 1038C49 1026 39 1013 31 1000C23 987 17 973 13 960C8 946 6 933 4 919C2 906 2 892 2 879C1 866 1 852 3 839C4 825 6 811 10 798C14 784 20 771 28 757C36 744 46 731 58 719C71 706 86 695 103 684C120 674 140 664 161 656C181 648 204 640 226 634C249 628 272 623 296 619C319 614 344 611 368 608C392 606 416 604 440 603C464 602 488 602 512 603C536 604 560 606 582 609C605 613 628 617 649 622C670 628 691 634 710 641C729 647 747 655 765 663C783 670 799 678 816 686C833 694 850 701 868 709C885 718 903 726 921 734C939 743 958 752 975 763C992 773 1010 784 1025 796C1039 808 1053 822 1062 835C1072 849 1079 864 1081 879Z", "M971 838C972 850 970 863 967 874C963 886 957 898 950 909C942 920 933 931 922 941C912 952 899 962 886 971C873 980 858 988 843 996C827 1004 810 1011 792 1016C775 1022 756 1027 737 1031C718 1035 698 1038 679 1040C660 1042 640 1042 621 1043C602 1044 584 1044 566 1044C547 1044 530 1044 512 1044C494 1044 477 1044 458 1044C440 1044 421 1045 402 1044C383 1044 363 1043 343 1042C323 1040 303 1038 283 1034C264 1030 245 1025 227 1019C210 1013 193 1006 179 997C164 989 152 979 141 969C131 960 122 949 115 938C108 927 102 916 98 905C93 894 90 883 87 872C85 861 83 850 83 838C83 827 83 816 86 805C88 794 91 782 97 771C103 761 110 750 119 740C128 730 139 720 151 711C163 702 177 693 191 685C205 678 221 670 237 664C253 657 269 651 286 645C303 639 320 634 338 629C356 624 375 620 394 617C413 613 432 611 452 609C472 608 492 607 512 608C532 609 552 611 571 614C589 617 608 622 625 627C642 631 659 637 674 643C690 649 704 655 719 661C734 667 748 673 763 679C777 685 792 691 807 698C822 704 838 711 853 718C868 725 883 733 897 742C910 750 924 760 934 770C945 780 954 792 960 803C966 814 970 826 971 838Z", "M860 798C860 807 860 816 858 825C856 834 853 843 849 852C845 861 839 870 832 878C825 887 817 895 807 902C797 910 786 916 773 922C761 928 747 933 732 938C718 942 702 945 686 947C671 950 655 951 640 952C625 953 610 953 595 954C581 954 567 954 553 954C539 955 526 955 512 956C498 956 485 957 470 958C456 958 441 959 426 959C411 959 395 959 380 957C364 956 349 954 334 950C319 947 304 943 291 938C278 933 265 927 254 921C243 915 232 907 223 900C214 893 206 885 199 876C192 868 186 860 181 851C177 843 173 834 170 825C168 816 167 807 167 798C168 789 170 780 173 771C177 762 182 754 189 746C195 738 204 730 212 723C221 715 231 709 241 702C251 696 262 690 273 684C283 678 294 672 306 667C317 661 328 656 340 651C352 646 365 641 378 636C391 632 405 628 420 625C434 622 450 620 465 619C481 617 497 617 512 618C527 619 543 621 558 623C572 626 587 629 600 633C614 636 627 640 639 644C652 648 664 653 676 657C689 661 701 666 713 670C725 675 737 680 749 685C761 690 773 696 784 702C795 708 805 715 814 722C823 729 832 737 838 745C844 753 850 762 853 771C857 780 859 789 860 798Z", "M754 757C755 764 756 770 755 777C755 783 754 790 752 796C750 802 746 809 742 815C737 821 731 827 724 832C717 837 708 842 699 846C690 850 679 854 668 856C658 859 646 861 635 863C624 864 613 865 602 866C592 867 581 867 571 868C561 869 551 869 541 870C532 870 522 871 512 872C502 872 492 873 482 873C471 874 461 874 450 873C439 873 429 872 418 871C407 869 397 867 386 865C376 862 366 859 357 856C347 853 338 849 329 844C321 840 312 836 305 831C297 826 290 820 284 815C278 809 272 803 268 797C264 790 261 784 260 777C258 771 258 764 260 757C261 751 264 744 268 738C272 732 278 726 284 720C289 715 296 710 303 705C310 700 317 696 324 691C332 687 339 682 346 678C353 674 360 670 367 666C375 662 383 657 391 654C399 650 408 646 417 643C426 640 436 637 447 635C457 633 468 632 479 631C490 630 501 630 512 630C523 631 534 632 544 633C555 635 565 636 576 638C586 640 596 643 605 645C615 647 625 650 634 653C644 656 653 659 662 662C671 666 680 669 688 674C696 678 703 683 710 687C716 692 722 698 727 703C733 709 737 715 740 720C744 726 747 732 749 739C751 745 753 751 754 757Z", "M655 717C656 721 657 724 657 728C657 732 657 736 655 740C654 744 652 748 649 751C646 755 642 758 638 761C633 764 628 767 622 769C617 772 610 774 604 775C598 777 591 778 585 779C579 780 572 781 566 782C560 783 554 784 548 784C542 785 536 786 530 786C524 787 518 787 512 787C506 787 500 788 494 787C487 787 481 787 475 786C469 786 463 785 456 784C450 783 444 781 438 780C432 779 426 777 420 775C414 773 408 771 403 769C397 767 391 764 386 761C381 758 376 755 372 752C368 749 364 745 362 741C360 737 358 733 358 729C357 725 358 721 359 717C361 713 364 709 366 705C369 702 373 698 377 695C381 692 385 689 389 686C393 683 397 680 401 678C405 675 409 672 413 670C417 667 421 665 426 662C430 660 435 657 440 655C445 653 450 651 456 649C462 648 468 646 474 645C480 644 486 643 493 643C499 642 506 642 512 642C518 642 525 642 531 642C538 643 544 643 551 644C557 645 564 645 570 647C577 648 583 649 589 651C595 653 601 655 606 657C611 660 616 662 620 665C624 668 628 671 632 675C635 678 638 681 640 685C643 688 645 692 646 695C648 699 650 702 652 706C653 709 654 713 655 717Z"], "simbolo": ["M201.9 146.0C202.9 149.4 203.2 153.2 202.0 156.6C200.9 160.1 198.4 163.6 195.1 166.6C191.8 169.7 187.1 172.4 182.4 174.8C177.6 177.2 172.1 179.2 166.8 181.0C161.5 182.8 156.2 184.3 150.8 185.9C145.5 187.4 140.3 188.8 134.9 190.1C129.4 191.4 123.9 192.7 118.0 193.5C112.2 194.4 106.1 195.0 100.0 195.1C93.9 195.2 87.6 194.8 81.7 194.1C75.9 193.3 70.1 192.1 64.7 190.7C59.3 189.3 54.2 187.5 49.4 185.7C44.5 183.9 39.9 181.9 35.6 179.7C31.3 177.6 27.1 175.3 23.5 172.8C19.9 170.3 16.5 167.5 14.0 164.7C11.5 161.8 9.6 158.7 8.4 155.5C7.1 152.4 6.7 149.2 6.5 146.0C6.3 142.8 6.7 139.6 7.3 136.3C8.0 133.1 8.7 129.8 10.2 126.5C11.6 123.2 13.3 119.8 16.0 116.6C18.7 113.4 22.1 110.1 26.5 107.5C30.9 104.9 36.5 102.5 42.4 100.8C48.3 99.2 55.2 98.2 61.7 97.6C68.3 97.1 75.3 97.3 81.6 97.6C88.0 97.9 94.1 98.7 100.0 99.5C105.9 100.2 111.3 101.0 116.8 101.9C122.2 102.7 127.5 103.5 132.7 104.6C138.0 105.7 143.2 106.8 148.2 108.2C153.2 109.6 158.1 111.3 162.6 113.2C167.2 115.1 171.4 117.3 175.5 119.6C179.5 121.9 183.3 124.5 186.7 127.2C190.1 129.9 193.5 132.9 196.0 136.0C198.6 139.1 200.9 142.6 201.9 146.0Z", "M183.4 140.0C184.2 142.8 184.0 145.9 182.8 148.6C181.6 151.4 179.1 154.2 176.2 156.5C173.3 158.9 169.4 161.0 165.5 162.9C161.7 164.8 157.4 166.4 153.3 167.9C149.2 169.4 145.0 170.7 140.8 172.0C136.5 173.2 132.3 174.3 127.9 175.2C123.4 176.1 118.8 176.9 114.2 177.4C109.6 177.8 104.7 178.0 100.0 178.0C95.3 177.9 90.5 177.5 85.9 177.0C81.3 176.6 76.8 175.9 72.3 175.0C67.8 174.2 63.3 173.3 59.0 172.1C54.8 170.9 50.4 169.6 46.6 168.0C42.8 166.4 39.1 164.4 36.2 162.3C33.3 160.2 31.0 157.8 29.3 155.3C27.7 152.9 26.8 150.2 26.2 147.7C25.6 145.1 25.6 142.6 25.6 140.0C25.6 137.4 25.8 134.9 26.2 132.3C26.6 129.7 27.0 127.0 28.2 124.4C29.3 121.8 30.7 119.0 33.0 116.5C35.3 114.1 38.3 111.6 42.0 109.6C45.7 107.7 50.3 106.0 55.0 104.7C59.7 103.5 65.1 102.7 70.1 102.2C75.2 101.7 80.5 101.6 85.4 101.6C90.4 101.6 95.3 101.9 100.0 102.2C104.7 102.6 109.3 103.1 113.8 103.7C118.2 104.4 122.6 105.2 126.7 106.3C130.8 107.3 134.7 108.5 138.5 109.9C142.2 111.2 145.6 112.7 149.1 114.3C152.6 115.8 155.9 117.5 159.3 119.3C162.6 121.0 166.2 122.9 169.3 125.0C172.5 127.1 175.8 129.3 178.2 131.9C180.5 134.4 182.6 137.2 183.4 140.0Z", "M162.9 134.0C163.3 136.1 162.8 138.4 161.8 140.4C160.8 142.5 158.8 144.5 156.8 146.3C154.7 148.1 151.9 149.7 149.2 151.2C146.5 152.7 143.5 154.0 140.5 155.2C137.5 156.4 134.3 157.4 131.0 158.3C127.7 159.2 124.3 159.9 120.8 160.4C117.4 160.8 113.8 161.1 110.4 161.3C106.9 161.4 103.4 161.4 100.0 161.3C96.6 161.2 93.2 161.1 89.8 160.9C86.4 160.7 82.9 160.5 79.4 160.1C75.8 159.7 72.1 159.3 68.7 158.6C65.2 157.8 61.6 156.9 58.7 155.6C55.7 154.4 53.0 152.8 50.9 151.2C48.8 149.5 47.4 147.6 46.2 145.7C45.1 143.8 44.6 141.8 44.2 139.8C43.8 137.9 43.7 135.9 43.6 134.0C43.6 132.1 43.6 130.1 44.0 128.2C44.4 126.2 44.8 124.2 45.9 122.3C47.0 120.3 48.4 118.4 50.4 116.7C52.4 114.9 55.0 113.3 57.9 111.9C60.7 110.6 64.1 109.4 67.5 108.5C70.8 107.6 74.5 106.9 78.1 106.3C81.7 105.7 85.4 105.3 89.0 105.1C92.7 104.9 96.4 104.8 100.0 105.0C103.6 105.1 107.2 105.5 110.6 106.1C114.0 106.7 117.2 107.5 120.2 108.4C123.2 109.3 126.0 110.5 128.7 111.5C131.4 112.6 133.8 113.8 136.4 114.9C139.1 116.1 141.7 117.2 144.4 118.5C147.1 119.7 150.1 121.0 152.6 122.6C155.1 124.1 157.7 125.9 159.4 127.8C161.2 129.7 162.5 131.9 162.9 134.0Z", "M141.3 128.0C141.5 129.4 141.1 130.9 140.5 132.2C139.9 133.6 138.8 134.9 137.6 136.2C136.4 137.4 134.9 138.6 133.2 139.6C131.5 140.7 129.6 141.6 127.6 142.4C125.5 143.2 123.2 143.9 120.9 144.4C118.6 144.9 116.1 145.1 113.7 145.4C111.4 145.6 109.0 145.6 106.7 145.6C104.4 145.6 102.2 145.6 100.0 145.6C97.8 145.6 95.6 145.7 93.3 145.6C91.0 145.6 88.6 145.7 86.2 145.5C83.7 145.3 81.1 145.1 78.8 144.6C76.4 144.2 74.0 143.5 72.1 142.6C70.1 141.8 68.4 140.7 67.0 139.6C65.6 138.4 64.6 137.1 63.8 135.9C63.0 134.6 62.5 133.3 62.1 132.0C61.7 130.6 61.4 129.3 61.4 128.0C61.4 126.7 61.5 125.3 61.9 124.0C62.3 122.7 63.0 121.4 64.0 120.2C65.0 119.0 66.4 117.8 67.9 116.8C69.4 115.7 71.3 114.8 73.1 113.9C75.0 113.1 77.0 112.3 79.1 111.6C81.2 110.9 83.3 110.3 85.6 109.8C87.8 109.3 90.2 108.8 92.6 108.5C95.0 108.3 97.6 108.2 100.0 108.3C102.4 108.4 104.9 108.7 107.2 109.1C109.4 109.6 111.5 110.2 113.5 110.9C115.5 111.5 117.3 112.3 119.1 113.0C121.0 113.7 122.7 114.4 124.5 115.1C126.4 115.9 128.3 116.6 130.2 117.4C132.0 118.3 134.0 119.2 135.6 120.3C137.1 121.4 138.6 122.6 139.6 123.9C140.6 125.2 141.2 126.6 141.3 128.0Z", "M120.1 122.0C120.2 122.7 120.1 123.4 119.9 124.1C119.7 124.8 119.3 125.4 118.8 126.1C118.3 126.7 117.7 127.4 116.9 127.9C116.0 128.4 115.0 128.9 114.0 129.3C112.9 129.7 111.6 130.0 110.4 130.2C109.2 130.4 107.9 130.4 106.7 130.5C105.5 130.6 104.4 130.6 103.3 130.6C102.1 130.6 101.1 130.7 100.0 130.7C98.9 130.7 97.8 130.8 96.6 130.9C95.5 130.9 94.2 130.9 93.0 130.8C91.8 130.7 90.5 130.6 89.4 130.3C88.2 130.1 87.1 129.7 86.1 129.3C85.1 128.9 84.2 128.3 83.5 127.8C82.7 127.2 82.1 126.6 81.6 126.0C81.1 125.4 80.7 124.7 80.4 124.0C80.2 123.4 80.0 122.7 80.1 122.0C80.1 121.3 80.3 120.6 80.7 120.0C81.1 119.3 81.6 118.7 82.3 118.2C82.9 117.6 83.7 117.1 84.6 116.6C85.4 116.1 86.2 115.7 87.1 115.2C88.0 114.8 88.8 114.4 89.8 114.0C90.8 113.6 91.7 113.2 92.8 112.9C93.9 112.6 95.1 112.4 96.3 112.2C97.5 112.1 98.8 112.0 100.0 112.1C101.2 112.1 102.5 112.3 103.6 112.5C104.7 112.8 105.8 113.1 106.8 113.4C107.9 113.7 108.8 114.0 109.8 114.3C110.8 114.7 111.7 115.0 112.7 115.4C113.6 115.7 114.6 116.1 115.5 116.6C116.4 117.0 117.2 117.6 117.9 118.1C118.5 118.7 119.1 119.3 119.5 120.0C119.8 120.6 120.0 121.3 120.1 122.0Z"]};
  var TINTA = '#1f2a2e', OLIVA = '#5d6b2f', OLIVA_CLARA = '#a3ad74', AREIA = '#e9dfc4', AREIA_CLARA = '#f6f1e4', TERRA = '#b85a33', CREME = '#efe8d6';

  /* 4x4 genérico de perfil curto e alto (frente para a direita): rack com caixa, snorkel, para-choque de aço,
     pneus de garras grandes. Janelas são furos (regra par-ímpar), então serve em uma cor. Caixa 0 0 300 200. */
  function roda(cx, cy, cor) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="43" fill="none" stroke="' + cor + '" stroke-width="9" pathLength="100" stroke-dasharray="4.2 2.9"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="33" fill="none" stroke="' + cor + '" stroke-width="16"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="9" fill="' + cor + '"/>';
  }
  function carro(cor) {
    return '<path d="M52 30h140M66 30v12M178 30v12" fill="none" stroke="' + cor + '" stroke-width="6" stroke-linecap="round"/>' +
      '<rect x="92" y="15" width="62" height="13" rx="3" fill="' + cor + '"/>' +
      '<path fill="' + cor + '" fill-rule="evenodd" d="M26 134V62q0-22 22-22H190q8 0 12 7l20 40 46 4q12 1 12 13v30h-6a52 52 0 0 0-104 0h-40a52 52 0 0 0-104 0zM46 54h64v34H46zM120 54h66q5 0 8 5l14 29h-88z"/>' +
      '<path d="M246 94L216 38l2-9" fill="none" stroke="' + cor + '" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<rect x="274" y="108" width="18" height="22" rx="3" fill="' + cor + '"/>' +
      roda(78, 150, cor) + roda(222, 150, cor);
  }

  /* Picape no mesmo traço, para "Serve para picape e para jipe". Caixa 0 0 400 200. */
  function picape(cor) {
    return '<path fill="' + cor + '" fill-rule="evenodd" d="M20 134V100q0-8 8-8h132V54q0-14 14-14h56q9 0 13 7l22 40 86 4q14 1 14 14v29h-15a50 50 0 0 0-100 0H150a50 50 0 0 0-100 0zM176 52h28v36h-28zM212 52h20q5 0 8 5l16 31h-44z"/>' +
      '<path d="M36 92V70h112v22" fill="none" stroke="' + cor + '" stroke-width="7" stroke-linecap="round"/>' +
      '<rect x="362" y="108" width="18" height="22" rx="3" fill="' + cor + '"/>' +
      roda(100, 150, cor) + roda(300, 150, cor);
  }

  /* Curvas de nível. As linhas de fora são recortadas numa clareira em volta do carro (recorte = [x0, y0, x1, y1]),
     para não passarem por trás dele; o cume (a curva de dentro) fica inteiro, debaixo das rodas. */
  var nRecorte = 0;
  function niveis(lista, corLinha, corCume, larg, recorte) {
    var s = '', clip = '';
    if (recorte) {
      var id = 'd05-clareira-' + (++nRecorte), r = recorte;
      s += '<clipPath id="' + id + '"><path clip-rule="evenodd" d="M-2000-2000H3000V3000H-2000zM' + r[0] + ' ' + r[1] + 'H' + r[2] + 'V' + r[3] + 'H' + r[0] + 'z"/></clipPath>';
      clip = ' clip-path="url(#' + id + ')"';
    }
    s += '<g' + clip + '>';
    for (var i = 0; i < lista.length - 1; i++) s += '<path d="' + lista[i] + '" fill="none" stroke="' + corLinha + '" stroke-width="' + larg + '"/>';
    return s + '</g><path d="' + lista[lista.length - 1] + '" fill="' + corCume + '" stroke="' + corLinha + '" stroke-width="' + larg + '"/>';
  }

  /* Caixa do carro (para a clareira), já transformada: o carro ocupa x 14..300, y 4..196 da sua caixa. */
  function clareira(tx, ty, e, folgaBaixo) {
    return [tx + 4 * e, ty, tx + 304 * e, ty + (150 - folgaBaixo) * e];
  }

  /* Símbolo para o logotipo: o morro em curvas e o 4x4 no cume. Caixa 0 0 200 200. */
  function simbolo(corLinha, corCume, corCarro) {
    return niveis(CURVAS.simbolo, corLinha, corCume, 3.2, clareira(11, 12, 0.56, -32)) +
      '<g transform="translate(11 12) scale(.56)">' + carro(corCarro) + '</g>';
  }

  function logoH(corLinha, corCume, corCarro, corTexto, corSub) {
    return simbolo(corLinha, corCume, corCarro) +
      '<text x="222" y="100" font-family="\'Space Grotesk\'" font-weight="700" font-size="62" letter-spacing="-1" fill="' + corTexto + '" textLength="440" lengthAdjust="spacingAndGlyphs">Diário da Bruta</text>' +
      '<path d="M224 124c40-8 80 8 120 0s80-8 118 0" fill="none" stroke="' + corLinha + '" stroke-width="2.5" stroke-dasharray="7 5"/>' +
      '<path d="M226 160l9-15 9 15z" fill="' + corCume + '"/>' +
      '<text x="254" y="160" font-family="\'Space Grotesk\'" font-weight="500" font-size="22" letter-spacing="4" fill="' + corSub + '">MANUTENÇÃO 4X4</text>';
  }
  function logoV(corLinha, corCume, corCarro, corTexto, corSub) {
    return '<g transform="translate(90 0) scale(1.1)">' + simbolo(corLinha, corCume, corCarro) + '</g>' +
      '<text x="200" y="290" text-anchor="middle" font-family="\'Space Grotesk\'" font-weight="700" font-size="50" letter-spacing="-1" fill="' + corTexto + '" textLength="350" lengthAdjust="spacingAndGlyphs">Diário da Bruta</text>' +
      '<path d="M40 310c40-7 80 7 120 0s80-7 120 0 80 7 80 0" fill="none" stroke="' + corLinha + '" stroke-width="2.5" stroke-dasharray="7 5"/>' +
      '<path d="M110 346l8-13 8 13z" fill="' + corCume + '"/>' +
      '<text x="134" y="346" font-family="\'Space Grotesk\'" font-weight="500" font-size="19" letter-spacing="3.5" fill="' + corSub + '">MANUTENÇÃO 4X4</text>';
  }

  var EST = {
    emBreve: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M12 6.5V12l3.5 2.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
    vencido: '<path fill="currentColor" fill-rule="evenodd" d="M12 1.8l10.8 19.4H1.2zM10.7 8.5h2.6v6.2h-2.6zM10.7 16.4h2.6v2.6h-2.6z"/>',
    emDia: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M7.5 12.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
    incompleto: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.6" stroke-dasharray="3.6 2.8"/>',
    bussola: '<circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 4.5l3 7.5h-6z" fill="currentColor"/><path d="M12 19.5l-3-7.5h6z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>'
  };

  Identidade.registrar({
    id: 'd05',
    numero: 5,
    nome: 'Curva de Nível',
    ideia: 'O mapa topográfico da expedição: as curvas de nível sobem a serra e a Bruta está no topo.',
    diario: false,
    eixos: {
      tom: { posicao: 1, texto: 'Expedição e paisagem: carta topográfica, serra, rota anotada.' },
      traco: { posicao: 0.2, texto: 'Geométrico: linhas de mapa calculadas e silhueta chapada, sem traço de mão.' },
      bruta: { posicao: 0, texto: 'Só voz, em "anotações de rota" com bússola, como quem marca o mapa.' },
      logo: { posicao: 1, texto: 'Símbolo de morro com o 4x4 no cume, mais o nome em letra geométrica.' },
      epoca: { posicao: 0.8, texto: 'Atual: chapado e limpo, com a calma de um mapa bem impresso.' },
      cor: { posicao: 0.15, texto: 'Terrosa e sóbria: verde-oliva, areia, terracota e tinta escura.' }
    },
    fontes: {
      titulo: { familia: 'Space Grotesk', pilha: "'Space Grotesk', sans-serif", pesos: '300 a 700 (título em 700)', pasta: 'spacegrotesk', estilo: 'font-weight:700;letter-spacing:-0.01em' },
      texto: { familia: 'Inter', pilha: "'Inter', sans-serif", pesos: '100 a 900 (texto em 400 e 600)', pasta: 'inter', estilo: 'font-weight:400' },
      numeros: 'titulo',
      nota: 'Space Grotesk tem cara de legenda de carta topográfica e algarismos de mesma largura para os km; Inter faz o texto longo, muito legível em tela pequena.'
    },
    paleta: {
      claro: { fundo: AREIA_CLARA, superficie: '#ebe2cb', texto: TINTA, textoSuave: '#474f45', acao: '#9a4422', textoSobreAcao: '#ffffff', venceEmBreve: '#7d4b00', vencido: '#a3132e', emDia: '#2d6a2e', incompleto: '#565b53' },
      escuro: { fundo: '#1b211b', superficie: '#272f26', texto: CREME, textoSuave: '#c0bba8', acao: '#e8936a', textoSobreAcao: '#1b211b', venceEmBreve: '#f0b85a', vencido: '#ff8f8f', emDia: '#8fd18b', incompleto: '#c7c3b5' },
      pares: [
        { rotulo: 'Tinta sobre areia (ícone, abertura, relatório)', modo: 'claro', frente: TINTA, fundo: AREIA },
        { rotulo: 'Creme sobre verde-oliva (faixa do cartão "anotação de rota", site)', modo: 'claro', frente: '#f6f1e4', fundo: '#4a5626' },
        { rotulo: 'Branco sobre "vencido" (selo cheio, modo claro)', modo: 'claro', frente: '#ffffff', fundo: '#a3132e' },
        { rotulo: 'Fundo escuro sobre "vencido" (selo cheio, modo escuro)', modo: 'escuro', frente: '#1b211b', fundo: '#ff8f8f' }
      ]
    },
    marca: { fundoClaro: AREIA_CLARA, fundoEscuro: '#1b211b', monoTinta: TINTA, monoFundo: '#ffffff' },
    simbolos: {
      icone: '<rect width="1024" height="1024" fill="' + AREIA + '"/>' + niveis(CURVAS.icone, OLIVA, TERRA, 13, clareira(178, 255, 2.1, -32)) +
        '<g transform="translate(178 255) scale(2.1)">' + carro(TINTA) + '</g>',
      logoH: { viewBox: '0 0 700 200', svg: logoH(OLIVA, TERRA, TINTA, TINTA, '#474f45') },
      logoHEscuro: { viewBox: '0 0 700 200', svg: logoH(OLIVA_CLARA, '#d9784c', CREME, CREME, '#c0bba8') },
      logoV: { viewBox: '0 0 400 370', svg: logoV(OLIVA, TERRA, TINTA, TINTA, '#474f45') },
      logoVEscuro: { viewBox: '0 0 400 370', svg: logoV(OLIVA_CLARA, '#d9784c', CREME, CREME, '#c0bba8') },
      logoHMono: { viewBox: '0 0 700 200', svg: logoH('currentColor', 'currentColor', 'currentColor', 'currentColor', 'currentColor') },
      logoVMono: { viewBox: '0 0 400 370', svg: logoV('currentColor', 'currentColor', 'currentColor', 'currentColor', 'currentColor') },
      extras: {
        simbolo: { viewBox: '0 0 200 200', svg: simbolo(OLIVA, TERRA, TINTA) },
        carro: { viewBox: '0 0 300 200', svg: carro('currentColor') },
        picape: { viewBox: '0 0 400 200', svg: picape('currentColor') },
        curvas: { viewBox: '0 0 1024 1024', svg: niveis(CURVAS.icone, 'currentColor', 'none', 6) },
        'e-breve': { viewBox: '0 0 24 24', svg: EST.emBreve },
        'e-vencido': { viewBox: '0 0 24 24', svg: EST.vencido },
        'e-dia': { viewBox: '0 0 24 24', svg: EST.emDia },
        'e-incompleto': { viewBox: '0 0 24 24', svg: EST.incompleto },
        bussola: { viewBox: '0 0 24 24', svg: EST.bussola }
      }
    },
    originalidade: {
      notas: 'O 4x4 aparece só de perfil, com para-lamas redondos, para-brisa inclinado, snorkel e rack; nenhuma grade, farol ou emblema. As curvas de nível são inventadas (soma de senos), não copiadas de nenhuma carta real, e não há coordenada de lugar nenhum.'
    }
  });
})();
