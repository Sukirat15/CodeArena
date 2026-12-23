--
-- PostgreSQL database dump
--

\restrict 6IUdiRDfRUSepgQXkZ4egmmMlAtLwWxDTV2BdnPxUJiRgVAnLMhpRIXN9deZlOB

-- Dumped from database version 19.0
-- Dumped by pg_dump version 19.0

-- Started on 2026-12-23 21:44:20

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 232 (class 1259 OID 24577)
-- Name: problem_test_cases; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.problem_test_cases (
    id integer NOT NULL,
    problem_id integer NOT NULL,
    input text NOT NULL,
    expected_output text NOT NULL,
    is_sample boolean DEFAULT false
);


ALTER TABLE public.problem_test_cases OWNER TO postgres;

--
-- TOC entry 231 (class 1259 OID 24576)
-- Name: problem_test_cases_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.problem_test_cases_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.problem_test_cases_id_seq OWNER TO postgres;

--
-- TOC entry 5101 (class 0 OID 0)
-- Dependencies: 231
-- Name: problem_test_cases_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.problem_test_cases_id_seq OWNED BY public.problem_test_cases.id;


--
-- TOC entry 228 (class 1259 OID 16405)
-- Name: problems; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.problems (
    id integer NOT NULL,
    title character varying(150) NOT NULL,
    difficulty character varying(150) NOT NULL,
    description text NOT NULL,
    constraints text
);


ALTER TABLE public.problems OWNER TO postgres;

--
-- TOC entry 227 (class 1259 OID 16404)
-- Name: problems_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.problems_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.problems_id_seq OWNER TO postgres;

--
-- TOC entry 5102 (class 0 OID 0)
-- Dependencies: 227
-- Name: problems_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.problems_id_seq OWNED BY public.problems.id;


--
-- TOC entry 230 (class 1259 OID 16420)
-- Name: submissions; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.submissions (
    id integer NOT NULL,
    user_id integer,
    problem_id integer,
    source_code text NOT NULL,
    language character varying(30) NOT NULL,
    status character varying(30) DEFAULT 'QUEUED'::character varying,
    execution_time integer,
    memory_kb integer
);


ALTER TABLE public.submissions OWNER TO postgres;

--
-- TOC entry 229 (class 1259 OID 16419)
-- Name: submissions_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.submissions_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.submissions_id_seq OWNER TO postgres;

--
-- TOC entry 5103 (class 0 OID 0)
-- Dependencies: 229
-- Name: submissions_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.submissions_id_seq OWNED BY public.submissions.id;


--
-- TOC entry 226 (class 1259 OID 16392)
-- Name: users; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.users (
    id integer NOT NULL,
    username character varying(50) NOT NULL,
    email character varying(100) NOT NULL,
    password character varying(255) NOT NULL
);


ALTER TABLE public.users OWNER TO postgres;

--
-- TOC entry 225 (class 1259 OID 16391)
-- Name: users_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.users_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.users_id_seq OWNER TO postgres;

--
-- TOC entry 5104 (class 0 OID 0)
-- Dependencies: 225
-- Name: users_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.users_id_seq OWNED BY public.users.id;


--
-- TOC entry 4920 (class 2604 OID 24580)
-- Name: problem_test_cases id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.problem_test_cases ALTER COLUMN id SET DEFAULT nextval('public.problem_test_cases_id_seq'::regclass);


--
-- TOC entry 4917 (class 2604 OID 16408)
-- Name: problems id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.problems ALTER COLUMN id SET DEFAULT nextval('public.problems_id_seq'::regclass);


--
-- TOC entry 4918 (class 2604 OID 16423)
-- Name: submissions id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.submissions ALTER COLUMN id SET DEFAULT nextval('public.submissions_id_seq'::regclass);


--
-- TOC entry 4916 (class 2604 OID 16395)
-- Name: users id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users ALTER COLUMN id SET DEFAULT nextval('public.users_id_seq'::regclass);


--
-- TOC entry 5095 (class 0 OID 24577)
-- Dependencies: 232
-- Data for Name: problem_test_cases; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.problem_test_cases (id, problem_id, input, expected_output, is_sample) FROM stdin;
1	1	2\n867 625\n1492	0 1	t
2	1	3\n-293 -260 -158\n-418	1 2	t
3	1	4\n551 -444 949 197\n1500	0 2	t
4	1	5\n113 540 -420 -345 507\n620	0 4	t
5	1	6\n796 94 201 -348 962 -136\n-147	2 3	t
6	1	7\n130 555 -456 -302 820 508 -345\n206	3 5	f
7	1	8\n-495 -437 439 -65 679 235 822 360\n914	4 5	f
8	1	9\n783 22 -287 -373 -457 711 119 -322 576\n-265	1 2	f
9	1	10\n905 403 312 472 643 -18 295 294 328 -150\n493	4 9	f
10	1	11\n753 488 818 -162 381 165 633 -479 879 17 384\n591	0 3	f
11	1	12\n411 -186 963 -370 916 -432 979 670 -187 515 -154 11\n776	2 8	f
12	1	13\n873 935 168 164 312 -487 407 560 378 523 625 -176 -366\n1083	7 9	f
13	1	14\n867 -170 333 538 -217 562 -34 -473 645 785 422 539 -246 719\n1141	10 13	f
14	1	15\n37 918 121 -143 605 -153 806 -496 -434 -382 427 163 -357 971 -213\n1134	11 13	f
15	1	16\n73 -331 29 -450 106 -439 858 -11 160 -77 -406 437 273 205 -435 952\n-201	10 13	f
16	1	17\n821 -489 264 302 699 634 -297 760 112 -229 -36 929 -144 -175 -200 -97 182\n-236	10 14	f
17	1	18\n268 -193 796 -123 223 623 -173 30 971 -217 948 -305 125 367 353 -228 454 -83\n-340	3 9	f
18	1	19\n-2 -318 -337 614 61 -46 -5 632 301 128 668 -92 670 939 808 806 -247 9 242\n4	6 17	f
19	1	20\n45 132 -427 -315 931 397 -454 -449 777 197 12 379 -60 407 853 -394 -110 338 -355 177\n789	8 10	f
20	1	2\n939 -248\n691	0 1	f
21	1	3\n23 900 -370\n530	1 2	f
22	1	4\n-463 -160 -267 -499\n-730	0 2	f
23	1	5\n-126 372 -311 -361 39\n-87	0 4	f
24	1	6\n878 376 128 574 495 -176\n950	1 3	f
25	1	7\n-56 650 140 -40 245 418 -296\n790	1 2	f
26	1	8\n259 763 -364 -216 -180 -484 -24 733\n547	1 3	f
27	1	9\n115 -425 -100 475 143 -173 225 -191 -171\n368	4 6	f
28	1	10\n-301 168 313 204 -353 43 121 980 -390 158\n-269	6 8	f
29	1	11\n105 924 650 -388 563 -491 521 -485 -386 488 -96\n626	0 6	f
30	1	12\n-49 35 785 -440 414 -188 341 5 898 -372 -218 321\n1199	2 4	f
31	1	13\n-347 32 -173 -177 -489 663 612 963 182 463 917 -371 -455\n9	2 8	f
32	1	14\n-343 101 740 828 747 -20 -14 667 20 562 290 -6 -1 156\n822	3 11	f
33	1	15\n168 -209 7 87 948 537 -470 823 766 445 -320 923 -494 34 490\n934	0 8	f
34	1	16\n657 706 96 953 -191 400 670 794 -57 -151 642 -204 248 -249 190 -303\n905	0 12	f
35	1	17\n-453 630 260 744 -50 570 -265 912 -264 -90 -496 8 550 265 845 990 752\n835	5 13	f
36	1	18\n288 136 935 -217 425 -479 193 -92 -309 407 674 805 711 605 508 -485 363 -169\n542	12 17	f
37	1	19\n772 -353 123 -409 -48 870 851 517 507 -240 -372 -121 956 214 -480 -235 -307 831 -318\n-607	10 15	f
38	1	20\n-394 -24 556 553 -242 570 897 882 866 159 91 664 460 -51 903 -231 762 261 194 384\n729	5 9	f
39	1	2\n661 834\n1495	0 1	f
40	1	3\n8 -460 -493\n-485	0 2	f
41	1	4\n917 353 -440 573\n477	0 2	f
42	1	5\n-218 -73 -200 895 201\n-418	0 2	f
43	1	6\n220 606 620 499 886 -173\n1506	2 4	f
44	1	7\n56 -45 446 744 -491 441 173\n1190	2 3	f
45	1	8\n-360 812 275 790 219 -484 689 831\n1009	3 4	f
46	1	9\n398 55 606 471 418 762 854 231 135\n553	4 8	f
47	1	10\n140 -100 70 248 434 269 707 769 514 635\n-30	1 2	f
48	1	11\n-165 577 314 -344 524 -304 654 794 766 -34 507\n412	0 1	f
49	1	12\n819 -388 875 993 -12 388 -2 312 633 494 -226 351\n1344	3 11	f
50	1	13\n686 218 536 980 673 82 393 496 500 -96 -139 59 25\n1039	3 11	f
51	2	1\n-982\n-982	0	t
52	2	2\n847 1909\n-1100	-1	t
53	2	3\n-69 439 1491\n1491	2	t
54	2	4\n-684 876 1649 1716\n-1100	-1	t
55	2	5\n-488 494 720 1531 1995\n1531	3	t
56	2	6\n-680 -540 219 335 997 1232\n-1100	-1	f
57	2	7\n-793 -84 529 532 686 729 1712\n-793	0	f
58	2	8\n-778 -703 -515 -49 31 564 1387 1522\n-1100	-1	f
59	2	9\n-919 -186 -166 554 861 1267 1663 1764 1925\n-166	2	f
60	2	10\n-876 -725 -677 -105 136 466 954 1554 1642 1712\n-1100	-1	f
61	2	11\n-934 -893 -688 -647 -393 62 248 655 1120 1321 1607\n-393	4	f
62	2	12\n-935 159 162 357 609 743 779 814 959 1238 1648 1786\n-1100	-1	f
63	2	13\n-956 -331 274 347 396 441 641 829 1097 1465 1575 1950 1996\n641	6	f
64	2	14\n-851 -401 -297 36 350 567 613 1240 1242 1295 1410 1628 1677 1995\n-1100	-1	f
65	2	15\n-998 -896 -742 -547 -488 -389 192 422 465 541 575 1455 1463 1877 1899\n465	8	f
66	2	16\n-727 -146 -117 50 131 165 235 382 388 481 1490 1570 1626 1666 1732 1950\n-1100	-1	f
67	2	17\n-920 -486 -154 -149 -72 182 489 840 844 848 986 1155 1196 1483 1589 1868 1887\n986	10	f
68	2	18\n-961 -938 -690 -629 -380 -297 -267 -262 248 259 339 569 831 925 1129 1637 1790 1847\n-1100	-1	f
69	2	19\n-972 -815 -743 -662 -122 19 209 218 275 330 411 424 515 1206 1415 1449 1481 1614 1938\n515	12	f
70	2	20\n-793 -702 -613 -549 -528 -208 -198 -114 597 600 701 798 812 883 998 1112 1328 1373 1527 1571\n-1100	-1	f
71	2	21\n-934 -557 -526 -433 -413 -128 303 382 513 518 745 868 955 1268 1395 1421 1446 1509 1519 1634 1927\n1395	14	f
72	2	22\n-884 -811 -419 -222 -166 -146 -100 -11 17 334 386 392 462 626 662 727 1005 1117 1242 1265 1843 1891\n-1100	-1	f
73	2	23\n-712 -684 -609 -506 -168 -137 -5 73 412 512 513 683 733 801 969 1056 1068 1154 1223 1284 1321 1377 1702\n1068	16	f
74	2	24\n-809 -395 -366 -360 -326 -137 23 58 231 661 684 1080 1305 1404 1423 1517 1577 1605 1666 1679 1734 1772 1850 1869\n-1100	-1	f
75	2	25\n-899 -889 -822 -751 -748 -575 -186 -11 15 138 189 250 280 325 401 479 678 891 1534 1552 1700 1719 1776 1850 1910\n1534	18	f
76	2	1\n-882\n-1100	-1	f
77	2	2\n-518 816\n-518	0	f
78	2	3\n-949 -184 1306\n-1100	-1	f
79	2	4\n-494 787 801 1704\n-494	0	f
80	2	5\n-941 -913 -595 -275 1599\n-1100	-1	f
81	2	6\n-858 -746 516 550 1377 1975\n-858	0	f
82	2	7\n-604 -304 -239 226 716 893 1871\n-1100	-1	f
83	2	8\n-302 -298 -221 -220 7 178 473 1979\n-302	0	f
84	2	9\n-196 48 651 1017 1384 1716 1726 1856 1942\n-1100	-1	f
85	2	10\n-852 -785 -739 -664 -319 -5 338 345 1618 1841\n1618	8	f
86	2	11\n-876 -687 -332 -246 67 926 1047 1312 1619 1637 1887\n-1100	-1	f
87	2	12\n3 21 106 148 375 437 470 760 877 884 1153 1922\n3	0	f
88	2	13\n-963 -954 -645 -487 98 533 538 1040 1109 1521 1600 1776 1965\n-1100	-1	f
89	2	14\n-925 -870 -800 -164 84 202 419 584 750 798 1606 1835 1906 1958\n-925	0	f
90	2	15\n-973 -860 -699 -683 -662 -307 -291 -142 115 391 1103 1330 1335 1832 1875\n-1100	-1	f
91	2	16\n-795 -736 -577 -499 -344 62 95 338 673 723 854 956 1139 1241 1396 1571\n673	8	f
92	2	17\n-955 -875 -729 -530 -319 -3 127 137 383 387 401 1026 1442 1522 1586 1677 1949\n-1100	-1	f
93	2	18\n-991 -477 -453 -430 -424 24 62 650 923 978 1005 1052 1391 1513 1559 1683 1901 1912\n62	6	f
94	2	19\n-942 -926 -922 -707 -688 -581 -431 -353 -349 -252 -48 244 392 462 630 861 1181 1395 1869\n-1100	-1	f
95	2	20\n-931 -862 -776 -517 1 305 340 408 523 713 850 929 1021 1250 1518 1552 1608 1617 1808 1853\n523	8	f
96	2	21\n-616 -604 -577 -561 -346 -345 158 591 679 725 728 837 865 936 971 1025 1563 1616 1814 1873 1929\n-1100	-1	f
97	2	22\n-900 -752 -446 -415 -372 -217 -139 -23 112 220 321 528 543 942 1044 1066 1107 1182 1435 1521 1692 1874\n1044	14	f
98	2	23\n-979 -827 -544 -437 -418 -403 -398 -230 -115 531 612 848 1142 1188 1266 1268 1295 1371 1429 1581 1585 1782 1899\n-1100	-1	f
99	2	24\n-865 -782 -431 -410 -48 37 131 198 657 888 950 1158 1240 1366 1420 1520 1522 1565 1657 1700 1813 1869 1932 1978\n-865	0	f
100	2	25\n-942 -884 -861 -828 -754 -716 -660 -384 -359 -358 -347 -198 84 209 671 922 977 1011 1241 1442 1520 1555 1830 1844 1986\n-1100	-1	f
101	3	1\n5	5	t
102	3	2\n2 1	1 2	t
103	3	3\n0 1 2	0 1 2	t
104	3	4\n7 7 7 7	7 7 7 7	t
105	3	5\n-26 -71 -70 -87 -46	-87 -71 -70 -46 -26	t
106	3	6\n-74 89 62 -9 -16 68	-74 -16 -9 62 68 89	f
107	3	7\n-22 67 99 12 -32 -48 55	-48 -32 -22 12 55 67 99	f
108	3	8\n-57 -91 -33 -38 37 53 -13 -18	-91 -57 -38 -33 -18 -13 37 53	f
109	3	9\n-79 -93 59 3 -49 71 -91 61 -46	-93 -91 -79 -49 -46 3 59 61 71	f
110	3	10\n-34 -63 -95 -7 -29 62 79 -94 56 -68	-95 -94 -68 -63 -34 -29 -7 56 62 79	f
111	3	11\n-15 11 -82 73 38 77 -68 -50 -40 0 -67	-82 -68 -67 -50 -40 -15 0 11 38 73 77	f
112	3	12\n37 -59 92 -62 25 51 -97 -100 -40 -97 20 61	-100 -97 -97 -62 -59 -40 20 25 37 51 61 92	f
113	3	13\n-66 7 35 77 48 -100 -48 -56 90 85 46 54 -63	-100 -66 -63 -56 -48 7 35 46 48 54 77 85 90	f
114	3	14\n-65 79 -27 26 -80 -96 -39 87 46 -3 38 69 0 77	-96 -80 -65 -39 -27 -3 0 26 38 46 69 77 79 87	f
115	3	15\n-76 100 52 -62 28 -69 -43 26 -51 -51 1 11 57 62 -1	-76 -69 -62 -51 -51 -43 -1 1 11 26 28 52 57 62 100	f
116	3	16\n70 -7 -55 -79 -14 -53 -48 2 13 70 -81 61 -60 -63 79 33	-81 -79 -63 -60 -55 -53 -48 -14 -7 2 13 33 61 70 70 79	f
117	3	17\n97 35 90 22 84 -83 61 -73 -70 -52 -86 -50 -43 41 81 91 -46	-86 -83 -73 -70 -52 -50 -46 -43 22 35 41 61 81 84 90 91 97	f
118	3	18\n25 65 -95 9 80 -35 -62 55 -75 -93 81 -75 55 -27 -42 -50 97 -9	-95 -93 -75 -75 -62 -50 -42 -35 -27 -9 9 25 55 55 65 80 81 97	f
119	3	19\n-84 61 78 36 41 63 -57 -63 42 -26 1 58 -95 -80 -74 8 28 -98 -7	-98 -95 -84 -80 -74 -63 -57 -26 -7 1 8 28 36 41 42 58 61 63 78	f
120	3	20\n92 -1 76 37 30 -67 38 0 89 11 -94 -4 -36 20 -23 -56 -54 75 -90 -6	-94 -90 -67 -56 -54 -36 -23 -6 -4 -1 0 11 20 30 37 38 75 76 89 92	f
121	3	21\n45 -8 -25 61 45 36 -37 -51 -87 -62 -3 73 53 88 32 -49 -55 -40 8 -85 52	-87 -85 -62 -55 -51 -49 -40 -37 -25 -8 -3 8 32 36 45 45 52 53 61 73 88	f
122	3	22\n-49 -77 90 64 -11 54 17 -84 -50 41 69 -81 -5 -11 -18 12 21 -92 61 -33 7 -16	-92 -84 -81 -77 -50 -49 -33 -18 -16 -11 -11 -5 7 12 17 21 41 54 61 64 69 90	f
123	3	23\n-5 98 -30 -70 75 -35 60 -49 -90 -46 46 -85 30 89 19 -85 0 59 -58 -90 -50 -98 76	-98 -90 -90 -85 -85 -70 -58 -50 -49 -46 -35 -30 -5 0 19 30 46 59 60 75 76 89 98	f
124	3	24\n30 74 -53 -8 13 -51 -12 -40 -92 -73 74 77 -90 14 -18 96 -49 76 -91 65 -39 100 14 -74	-92 -91 -90 -74 -73 -53 -51 -49 -40 -39 -18 -12 -8 13 14 14 30 65 74 74 76 77 96 100	f
125	3	25\n43 -82 65 52 21 93 -56 83 44 -61 40 52 96 89 -38 -51 32 -52 77 44 50 -66 -98 96 98	-98 -82 -66 -61 -56 -52 -51 -38 21 32 40 43 44 44 50 52 52 65 77 83 89 93 96 96 98	f
126	3	26\n86 26 92 12 -66 30 -80 35 -1 13 90 34 -13 1 -93 75 -66 -82 54 72 95 8 5 66 -85 63	-93 -85 -82 -80 -66 -66 -13 -1 1 5 8 12 13 26 30 34 35 54 63 66 72 75 86 90 92 95	f
127	3	27\n15 -66 -73 46 14 35 -60 -9 -19 -45 17 -63 32 -13 -8 -55 20 80 -83 95 -76 46 24 11 -32 22 -83	-83 -83 -76 -73 -66 -63 -60 -55 -45 -32 -19 -13 -9 -8 11 14 15 17 20 22 24 32 35 46 46 80 95	f
128	3	28\n-12 56 16 -83 -94 48 -39 -70 1 85 -45 66 51 55 0 30 -89 -52 -27 -59 76 89 96 87 55 -77 -21 -72	-94 -89 -83 -77 -72 -70 -59 -52 -45 -39 -27 -21 -12 0 1 16 30 48 51 55 55 56 66 76 85 87 89 96	f
129	3	29\n36 -8 26 -76 -52 74 -17 14 -39 67 79 25 -89 -36 -92 41 5 -51 89 71 77 45 -70 74 -6 55 33 -53 39	-92 -89 -76 -70 -53 -52 -51 -39 -36 -17 -8 -6 5 14 25 26 33 36 39 41 45 55 67 71 74 74 77 79 89	f
130	3	30\n-8 -97 13 33 -23 60 98 99 34 -77 -16 34 68 97 9 73 -23 94 -99 -94 -36 -67 -80 24 -7 -32 -26 67 33 -28	-99 -97 -94 -80 -77 -67 -36 -32 -28 -26 -23 -23 -16 -8 -7 9 13 24 33 33 34 34 60 67 68 73 94 97 98 99	f
131	3	1\n11	11	f
132	3	2\n-51 -42	-51 -42	f
133	3	3\n43 -50 -17	-50 -17 43	f
134	3	4\n-26 -6 28 41	-26 -6 28 41	f
135	3	5\n-79 14 -28 -38 15	-79 -38 -28 14 15	f
136	3	6\n-87 -20 50 8 -90 57	-90 -87 -20 8 50 57	f
137	3	7\n-87 -100 -96 71 29 -99 96	-100 -99 -96 -87 29 71 96	f
138	3	8\n31 29 -100 45 93 -16 34 -49	-100 -49 -16 29 31 34 45 93	f
139	3	9\n-83 16 83 41 34 27 -44 85 -43	-83 -44 -43 16 27 34 41 83 85	f
140	3	10\n-54 87 30 -79 84 70 35 -25 24 -64	-79 -64 -54 -25 24 30 35 70 84 87	f
141	3	11\n80 -27 -8 65 -89 45 -38 99 55 -81 -27	-89 -81 -38 -27 -27 -8 45 55 65 80 99	f
142	3	12\n46 36 53 40 -100 -64 -81 -72 -7 -86 36 -78	-100 -86 -81 -78 -72 -64 -7 36 36 40 46 53	f
143	3	13\n47 12 -25 71 14 64 -33 -46 6 -15 62 82 -7	-46 -33 -25 -15 -7 6 12 14 47 62 64 71 82	f
144	3	14\n-66 -44 96 26 85 17 -57 16 65 55 -32 96 -38 -52	-66 -57 -52 -44 -38 -32 16 17 26 55 65 85 96 96	f
145	3	15\n-12 76 -97 61 -35 -28 -72 -47 64 -73 28 -41 85 62 -76	-97 -76 -73 -72 -47 -41 -35 -28 -12 28 61 62 64 76 85	f
146	3	16\n75 41 -99 8 -4 -69 3 -13 64 69 33 -78 -81 43 -37 4	-99 -81 -78 -69 -37 -13 -4 3 4 8 33 41 43 64 69 75	f
147	3	17\n-3 -38 74 17 -70 -53 51 60 77 -12 88 -43 -36 -49 -3 67 -49	-70 -53 -49 -49 -43 -38 -36 -12 -3 -3 17 51 60 67 74 77 88	f
148	3	18\n36 58 -66 1 -89 90 31 5 -49 71 -66 -98 76 35 -17 -33 33 -8	-98 -89 -66 -66 -49 -33 -17 -8 1 5 31 33 35 36 58 71 76 90	f
149	3	19\n-20 -25 60 -15 28 28 -63 35 20 56 22 -52 -83 -35 -89 85 -100 -18 -43	-100 -89 -83 -63 -52 -43 -35 -25 -20 -18 -15 20 22 28 28 35 56 60 85	f
150	3	20\n-91 14 31 39 50 10 24 -87 -38 55 72 34 -30 20 -81 -59 -22 35 96 -53	-91 -87 -81 -59 -53 -38 -30 -22 10 14 20 24 31 34 35 39 50 55 72 96	f
151	4	1\n-8	-8	t
152	4	2\n-5 -2 -8 -1	-1	t
153	4	3\n1 2 3 4 5	15	t
154	4	4\n-2 1 -3 4 -1 2 1 -5 4	6	t
155	4	5\n0 0 0 0 0	0	t
156	4	6\n-30 -15 -5 -21 45 21	66	f
157	4	7\n24 -42 -48 -45 -30 -43 -44	24	f
158	4	8\n3 32 -37 33 27 18 -9 -38	78	f
159	4	9\n-38 -47 11 -33 31 33 18 10 -37	92	f
160	4	10\n49 9 -38 -34 1 -50 -49 -45 29 -14	58	f
161	4	11\n12 -5 -27 50 -42 -45 23 -22 -32 -47 24	50	f
162	4	12\n19 18 16 -4 43 0 -1 -38 -48 34 -47 -43	92	f
163	4	13\n49 -36 50 -41 29 12 -44 43 -4 21 -35 32 0	79	f
164	4	14\n5 -31 -45 -32 -42 2 -42 6 -10 -15 42 9 -49 1	51	f
165	4	15\n-17 6 -35 -33 40 20 -5 25 23 5 13 -15 8 -19 14	121	f
166	4	16\n-29 -34 -37 24 4 -49 25 -4 -5 -14 -49 21 -33 -18 -27 -40	28	f
167	4	17\n31 -11 37 22 2 43 8 3 5 -37 32 22 24 50 -9 39 11	272	f
168	4	18\n4 -12 -20 -33 32 -2 47 -15 -36 -10 -47 21 21 -6 -46 -41 -34 -15	77	f
169	4	19\n-29 8 37 36 33 47 46 12 -21 -27 42 46 38 -36 47 2 -42 -30 -22	310	f
170	4	20\n-12 31 -31 -5 -39 12 8 -38 48 12 18 42 -18 -40 14 37 -15 -11 -37 -4	120	f
171	4	21\n-39 -49 11 25 -15 -39 30 -16 21 19 39 50 44 -43 22 -47 -13 8 -40 -39 36	187	f
172	4	22\n44 10 22 17 -6 -7 -10 21 24 -31 13 4 23 8 36 25 -10 22 -39 -24 17 -42	205	f
173	4	23\n-31 -11 -22 50 -20 -8 -33 34 -12 14 18 -30 -14 -6 -34 14 -12 23 29 -13 -29 -30 -8	54	f
174	4	24\n-20 -29 -37 37 -12 26 -50 -47 -20 8 -11 16 8 23 29 5 -34 38 25 -34 -6 -6 33 39	136	f
175	4	25\n9 -45 31 27 -1 31 -37 32 -41 -10 -9 24 -22 -49 -9 48 -40 -23 46 -49 -6 47 34 -19 -28	88	f
176	4	26\n37 19 0 -3 -13 -1 -40 -28 -30 -19 -27 -23 28 -1 42 8 -3 37 -46 -8 -47 -23 -16 24 -3 -32	111	f
177	4	27\n49 47 24 -49 26 -30 4 18 -19 5 -50 -41 50 30 31 17 -43 2 -40 3 8 -19 -6 1 13 -37 -2	128	f
178	4	28\n15 12 -7 14 -15 5 -30 17 -30 -20 49 -18 -50 5 -42 -22 -17 14 -39 -41 -32 -33 -8 -8 -43 -12 17 -31	49	f
179	4	29\n-17 -38 22 -41 1 -9 44 36 -13 -10 -2 30 32 50 -29 10 -12 50 43 -42 4 -15 6 34 38 -18 32 36 -32	304	f
180	4	30\n15 32 -26 -14 9 21 36 0 49 -38 -8 -32 -20 0 34 27 29 -37 -40 -15 -11 -48 13 -40 20 -34 -46 27 -7 -34	122	f
181	4	1\n-42	-42	f
182	4	2\n5 13	18	f
183	4	3\n-49 -1 -32	-1	f
184	4	4\n49 9 -5 -5	58	f
185	4	5\n18 35 19 23 -9	95	f
186	4	6\n17 -14 3 -12 -47 -7	17	f
187	4	7\n-48 19 -2 -48 -30 -42 8	19	f
188	4	8\n-6 19 39 -24 -46 -25 -16 -47	58	f
189	4	9\n-23 -37 -28 -37 14 34 9 -13 16	60	f
190	4	10\n-46 37 -2 -24 -3 -43 35 -5 -7 -23	37	f
191	4	11\n34 23 -36 50 36 -26 -44 -24 35 9 -44	107	f
192	4	12\n18 30 37 -12 35 -2 4 -36 -43 35 -5 24	110	f
193	4	13\n-26 -20 18 49 43 42 -32 -34 -12 22 9 26 -10	152	f
194	4	14\n7 -6 47 35 -28 9 12 -48 41 45 -4 35 48 47	240	f
195	4	15\n42 -38 -35 -31 -43 13 -23 10 38 -19 -9 37 16 33 -43	106	f
196	4	16\n-16 -43 -39 2 -11 -28 -15 -48 48 -16 30 -14 1 -11 44 -14	82	f
197	4	17\n-10 18 -30 46 -25 -26 10 35 -31 -37 -48 -42 -26 23 40 12 -36	75	f
198	4	18\n-24 18 -7 -6 45 46 44 -36 50 -25 -43 0 43 -45 -21 10 -43 40	154	f
199	4	19\n26 27 48 2 -12 -4 -7 -28 47 -2 -13 2 -30 45 14 14 21 -7 24	167	f
200	4	20\n2 23 23 -49 -49 -18 -13 32 -36 50 -32 30 48 5 11 35 1 35 31 -19	214	f
\.


--
-- TOC entry 5091 (class 0 OID 16405)
-- Dependencies: 228
-- Data for Name: problems; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.problems (id, title, difficulty, description, constraints) FROM stdin;
1	Two sum	Easy	find the two numbers whose sum equals target	2<=n<=10000
2	Binary Search	Medium	find target element in sorted array	Array must be sorted
3	Merge Sort	Medium	Sort an array using Merge Sort	1<=n<=100000
4	Maximum subarray	hard	It is the problem of maximum subarray	1<=n<=1000
\.


--
-- TOC entry 5093 (class 0 OID 16420)
-- Dependencies: 230
-- Data for Name: submissions; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.submissions (id, user_id, problem_id, source_code, language, status, execution_time, memory_kb) FROM stdin;
1	1	1	int main(){return 0;}	cpp	ACCEPTED	\N	\N
2	1	1	int main() { return 0; }	cpp	QUEUED	\N	\N
4	1	3	int main() { return 2; }	cpp	QUEUED	\N	\N
5	1	4	int main() { return 2; }	cpp	QUEUED	\N	\N
6	1	4	int main() { return 2; }	cpp	QUEUED	\N	\N
7	1	4	int main() { return 2; }	cpp	QUEUED	\N	\N
8	1	4	int main() { return 2; }	cpp	QUEUED	\N	\N
9	1	4	int main() { return 2; }	cpp	QUEUED	\N	\N
10	5	1	#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    int a, b;\n    cin >> a >> b;\n    cout << a + b << endl;\n    return 0;\n}	cpp	QUEUED	\N	\N
\.


--
-- TOC entry 5089 (class 0 OID 16392)
-- Dependencies: 226
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.users (id, username, email, password) FROM stdin;
1	Sukirat Singh	sukiratsingh16@gmail.com	temporary_hash
2	Rahul Kumar	rahulkumar@yahoo.com	temporary_hash
3	TestUser	testuser101@example.com	$2b$10$L5jaylrxfp.BRX0ymubR4ugItLro.CcOvCzv2vF/pII.dXbjNSaHG
4	Sukhmeet	sukiratsingh17@gmail.com	$2b$10$tqygKcqvnFA4cZp8x7DuSeryT.d2hDy7FClFQM/hDkp4CkH.MWiTi
5	NewUser	newuser2026@gmail.com	$2b$10$9k5pqTefsPJ.PlpDNG0P4u6z.DV8O3pb04g8qMCny3hylerVok2ky
6	Sukirat	newuser2027@gmail.com	$2b$10$kdOsUm6B0jt.AmIS3z4ST.Y2DReLBHeCmjQVd.FVNMm2MMzBDD1Dy
7	Sukirat123	sukiratsingh18@gmail.com	$2b$10$3th4d8bWdm8j57pFSCuHoO7JdXU7vabagCy0DaSnyrkXFRmrqXm.6
\.


--
-- TOC entry 5105 (class 0 OID 0)
-- Dependencies: 231
-- Name: problem_test_cases_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.problem_test_cases_id_seq', 200, true);


--
-- TOC entry 5106 (class 0 OID 0)
-- Dependencies: 227
-- Name: problems_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.problems_id_seq', 4, true);


--
-- TOC entry 5107 (class 0 OID 0)
-- Dependencies: 229
-- Name: submissions_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.submissions_id_seq', 10, true);


--
-- TOC entry 5108 (class 0 OID 0)
-- Dependencies: 225
-- Name: users_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.users_id_seq', 7, true);


--
-- TOC entry 4931 (class 2606 OID 24589)
-- Name: problem_test_cases problem_test_cases_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.problem_test_cases
    ADD CONSTRAINT problem_test_cases_pkey PRIMARY KEY (id);


--
-- TOC entry 4927 (class 2606 OID 16416)
-- Name: problems problems_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.problems
    ADD CONSTRAINT problems_pkey PRIMARY KEY (id);


--
-- TOC entry 4929 (class 2606 OID 16431)
-- Name: submissions submissions_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.submissions
    ADD CONSTRAINT submissions_pkey PRIMARY KEY (id);


--
-- TOC entry 4923 (class 2606 OID 16403)
-- Name: users users_email_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_email_key UNIQUE (email);


--
-- TOC entry 4925 (class 2606 OID 16401)
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- TOC entry 4934 (class 2606 OID 24590)
-- Name: problem_test_cases problem_test_cases_problem_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.problem_test_cases
    ADD CONSTRAINT problem_test_cases_problem_id_fkey FOREIGN KEY (problem_id) REFERENCES public.problems(id) ON DELETE CASCADE;


--
-- TOC entry 4932 (class 2606 OID 16437)
-- Name: submissions submissions_problem_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.submissions
    ADD CONSTRAINT submissions_problem_id_fkey FOREIGN KEY (problem_id) REFERENCES public.problems(id);


--
-- TOC entry 4933 (class 2606 OID 16432)
-- Name: submissions submissions_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.submissions
    ADD CONSTRAINT submissions_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id);


-- Completed on 2026-12-23 21:44:20

--
-- PostgreSQL database dump complete
--

\unrestrict 6IUdiRDfRUSepgQXkZ4egmmMlAtLwWxDTV2BdnPxUJiRgVAnLMhpRIXN9deZlOB

