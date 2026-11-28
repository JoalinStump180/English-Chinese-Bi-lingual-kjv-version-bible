this is fetched from : https://wordproject.org/bibles/parallel/2_lang/_zip/chinese_tr.zip

appmerge.py: make each english chapter append with the chs corresponding chapter. also fix the navigation links of the pages . 
gen-for-search_data_big.js.py : gen the search index, from the "chinese_tr\kj" dir 


------------------------------
search_data - single/multiple kw.js: include this in kj\index.htm ' s footer section , like this :

</footer>
<script src="search_data_big.js"></script>
<script src="search_data.js"></script>

and doing this will add a search bar in the kj\index.htm. 