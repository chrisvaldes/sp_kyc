package com.sprintpay.kyc.msuaa.service;

import com.sprintpay.kyc.msuaa.model.Champ;
import com.sprintpay.kyc.msuaa.service.dto.ChampDTO;

import java.util.List;

public interface ChampService {
    ChampDTO recupererChampParId(Long id);
    List<ChampDTO> listerChamp();
    //ChampDTO modifierChamp(Long id, ChampDTO dto);
    void supprimer(Long id);
    public ChampDTO creerChamp(ChampDTO champDTO) ;
    public List<Champ> getChampsByServiceId(Long serviceId) ;


}
