package br.ueg.trindade.taynara_web2.dto;

import java.util.List;

public record LoginResposta(String token, String nome, List<String> permissoes) {
}
