from django.core.paginator import EmptyPage, PageNotAnInteger, Paginator

TAMANHO_MAXIMO_PAGINA = 100


def get_pagination_params(page, size, default_size=5):
    try:
        page = int(page)
        page = max(page, 1)
    except (ValueError, TypeError):
        page = 1

    try:
        size = int(size)
        if size < 1:
            size = default_size
        elif size > TAMANHO_MAXIMO_PAGINA:
            size = TAMANHO_MAXIMO_PAGINA
    except (ValueError, TypeError):
        size = default_size

    return page, size


def get_page(queryset, page, size):
    paginator = Paginator(queryset, size)
    try:
        page = paginator.page(page)
    except PageNotAnInteger:
        page = paginator.page(1)
    except EmptyPage:
        page = paginator.page(paginator.num_pages or 1)
    return paginator, page


def get_pagination_data(page, size, paginator):
    return {
        'page': page.number,
        'size': size,
        'total_pages': paginator.num_pages,
        'total_items': paginator.count,
        'has_next': page.has_next(),
        'has_previous': page.has_previous(),
        'next_page': page.next_page_number() if page.has_next() else None,
        'previous_page': page.previous_page_number() if page.has_previous() else None,
    }
