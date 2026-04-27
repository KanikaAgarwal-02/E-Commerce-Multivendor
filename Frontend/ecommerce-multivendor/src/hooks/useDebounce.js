const debouncedSearch = useDebounce(search, 500)

useEffect(() => {

  dispatch(fetchProductsThunk({
    keyword: debouncedSearch
  }))

}, [debouncedSearch])