from rudia.validacoes_modelos.operacoes_gerais import OperacoesValidacao
from django.db import models
from typing import Optional

class ValidacaoCategoria:
    @staticmethod
    def validar_nome_categoria(nome_categoria:str, errors:dict, id_update: Optional[int] = None) -> str:
        ''' Importações Necessárias para Validar Nome da Categoria '''
        from rudia.models import Categoria

        '''
        Validações de Nome da Categoria
        1. Nome da categoria é obrigatório
        2. Nome da categoria deve ser único
        3. Nome da categoria deve conter apenas letras, espaços únicos e sem espaços no inicio e no fim
        4. Nome da categoria deve conter pelo menos 5 caracteres
        5. Nome da categoria deve conter no máximo 20 caracteres
        '''
        if not nome_categoria or not nome_categoria.strip():
            OperacoesValidacao.adicionar_mensagens_erros('nome_categoria', "O campo Nome é obrigatório.", errors)
            return nome_categoria
        if OperacoesValidacao.validar_unicidade({"nome_categoria": nome_categoria}, Categoria, id_update):
            OperacoesValidacao.adicionar_mensagens_erros('nome_categoria', "Já existe uma categoria com esse nome.", errors)
            return nome_categoria
        
        if not OperacoesValidacao.contem_apenas_letras_e_espacos(nome_categoria):
            OperacoesValidacao.adicionar_mensagens_erros('nome_categoria', "O nome contém caracteres inválidos. Permitidos: letra, espaços únicos e sem espaços no inicio e no fim.", errors)
        if len(nome_categoria) < 5:
            OperacoesValidacao.adicionar_mensagens_erros('nome_categoria', "O nome da categoria deve conter pelo menos 5 caracteres.", errors)
        if len(nome_categoria) > 20:
            OperacoesValidacao.adicionar_mensagens_erros('nome_categoria', "O nome da categoria deve conter no máximo 20 caracteres.", errors)
        
        return nome_categoria.strip()
    
    @staticmethod
    def validar_categoria(categoria: models.Model, tags, errors:dict) -> None:
        ''' Importações Necessárias para Validar Categoria '''
        from rudia.models import Categoria

        '''
        Validações da Chave Estrangeira Categoria
        1. Categoria é obrigatória
        2. Categoria deve existir
        '''

        if OperacoesValidacao.validar_foreign_key("categoria", categoria, "Categoria", Categoria, errors):
            categorias = tags.exclude(categoria=categoria)
            if categorias.count() > 0:
                OperacoesValidacao.adicionar_mensagens_erros('tags', "Existem TAGs com categoria incompatível com o serviço", errors)

class ValidacaoTag:
    @staticmethod
    def validar_nome_tag(nome_tag:str, categoria, errors:dict, id_update: Optional[int] = None) -> str:
        ''' Importações Necessárias para Validar Nome da TAG '''
        from rudia.models import Tag

        '''
        Validações de Nome da TAG
        1. Nome da TAG é obrigatório
        2. Não pode ter duas TAGs com o mesmo nome vinculadas a uma mesma categoria
        3. Nome da TAG deve conter apenas letras e números; espaços, pontos, hífens únicos e sem espaços no inicio e no fim.
        4. Nome da TAG deve conter pelo menos 5 caracteres
        5. Nome da TAG deve conter no máximo 20 caracteres
        '''

        ValidacaoTag.validar_categoria_tag(categoria, errors)
        if not nome_tag:
            OperacoesValidacao.adicionar_mensagens_erros('nome_tag', "O campo Nome é obrigatório.", errors)
            return nome_tag
        if OperacoesValidacao.validar_unicidade({"nome_tag": nome_tag, "categoria": categoria}, Tag, id_update):
            OperacoesValidacao.adicionar_mensagens_erros('nome_tag', "Já existe uma TAG com esse nome vinculada a esta categoria.", errors)
            return nome_tag
        
        if not OperacoesValidacao.contem_apenas_lephn(nome_tag):
            OperacoesValidacao.adicionar_mensagens_erros('nome_tag', "O nome da TAG contém caracteres inválidos. Permitidos: letras e números; espaços, pontos, hífens únicos e sem espaços no inicio e no fim.", errors)
        if len(nome_tag) < 5:
            OperacoesValidacao.adicionar_mensagens_erros('nome_tag', "O nome da TAG deve conter pelo menos 5 caracteres.", errors)
        if len(nome_tag) > 30:
            OperacoesValidacao.adicionar_mensagens_erros('nome_tag', "O nome da TAG deve conter no máximo 20 caracteres.", errors)
        
        return nome_tag.strip()
    
    @staticmethod
    def validar_categoria_tag(categoria: models.Model, errors:dict) -> None:
        ''' Importações Necessárias para Validar Categoria da Tag '''
        from rudia.models import Categoria

        '''
        Validações da Chave Estrangeira Categoria
        1. Categoria é obrigatória
        2. Categoria deve existir
        '''
       
        OperacoesValidacao.validar_foreign_key("categoria", categoria, "Categoria", Categoria, errors)
